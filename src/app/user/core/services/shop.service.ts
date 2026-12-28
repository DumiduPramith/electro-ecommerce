import {Injectable, WritableSignal, computed, signal} from '@angular/core'
import {shopData} from '../../DataApi/shop.data'

export interface ShopItem {
  id: number
  name: string
  image: string
  price: number
  options: {[name: string]: string}
}

export interface CartItem extends ShopItem {
  qty: number
}

export interface Order {
  id: number
  date: string
  items: CartItem[]
  shipping: number
  discount: number
  total: number
  customer: {[field: string]: string}
}

export const MAX_QTY = 99

const cents = (value: number) => Math.round(value * 100) / 100

// the same product with other options is its own cart line
export const itemKey = (item: ShopItem) =>
  item.id + JSON.stringify(item.options)

function load<T>(key: string): T[] {
  try {
    const value = JSON.parse(localStorage.getItem(key) ?? '[]')
    return Array.isArray(value) ? value : []
  } catch {
    return []
  }
}

@Injectable({
  providedIn: 'root',
})
export class ShopService {
  private readonly cartItems = signal(load<CartItem>('cart'))
  private readonly wishlistItems = signal(load<ShopItem>('wishlist'))
  private readonly placedOrders = signal(load<Order>('orders'))
  private readonly promoRate = signal(0)

  readonly cart = this.cartItems.asReadonly()
  readonly wishlist = this.wishlistItems.asReadonly()
  readonly orders = this.placedOrders.asReadonly()

  readonly cartCount = computed(() =>
    this.cart().reduce((sum, item) => sum + item.qty, 0)
  )
  readonly subtotal = computed(() =>
    cents(this.cart().reduce((sum, item) => sum + item.price * item.qty, 0))
  )
  readonly shipping = computed(() =>
    this.cart().length ? shopData.shippingCost : 0
  )
  readonly discount = computed(() => cents(this.subtotal() * this.promoRate()))
  readonly total = computed(() =>
    cents(this.subtotal() + this.shipping() - this.discount())
  )

  constructor() {
    // another tab changed the shop: without this, saving here would undo it
    window.addEventListener('storage', () => {
      this.cartItems.set(load('cart'))
      this.wishlistItems.set(load('wishlist'))
      this.placedOrders.set(load('orders'))
    })
  }

  addToCart(item: ShopItem, qty = 1) {
    const line = this.cart().find((i) => itemKey(i) === itemKey(item))
    if (line) {
      this.setQty(line, line.qty + this.validQty(qty))
    } else {
      const {id, name, image, price, options} = item
      this.saveCart([
        ...this.cart(),
        {id, name, image, price, options, qty: this.validQty(qty)},
      ])
    }
  }

  setQty(item: ShopItem, qty: number) {
    const valid = this.validQty(qty)
    this.saveCart(
      this.cart().map((i) =>
        itemKey(i) === itemKey(item) ? {...i, qty: valid} : i
      )
    )
    return valid
  }

  removeFromCart(item: ShopItem) {
    this.saveCart(this.cart().filter((i) => itemKey(i) !== itemKey(item)))
  }

  inWishlist(id: number) {
    return this.wishlist().some((i) => i.id === id)
  }

  toggleWishlist({id, name, image, price, options}: ShopItem) {
    this.saveWishlist(
      this.inWishlist(id)
        ? this.wishlist().filter((i) => i.id !== id)
        : [...this.wishlist(), {id, name, image, price, options}]
    )
  }

  moveToWishlist(item: ShopItem) {
    if (!this.inWishlist(item.id)) {
      this.toggleWishlist(item)
    }
    this.removeFromCart(item)
  }

  moveToCart(item: ShopItem) {
    this.addToCart(item)
    this.toggleWishlist(item)
  }

  applyPromo(code: string) {
    const name = code.trim().toUpperCase()
    const valid = Object.keys(shopData.promoCodes).includes(name)
    this.promoRate.set(valid ? shopData.promoCodes[name] : 0)
    return valid
  }

  placeOrder(customer: {[field: string]: string}) {
    if (!this.cart().length) {
      return
    }
    const order: Order = {
      id: 1001 + this.orders().length,
      date: new Date().toISOString(),
      items: this.cart(),
      shipping: this.shipping(),
      discount: this.discount(),
      total: this.total(),
      customer,
    }
    this.save('orders', this.placedOrders, [order, ...this.orders()])
    this.saveCart([])
    this.promoRate.set(0)
  }

  private validQty(qty: number) {
    return Math.min(MAX_QTY, Math.max(1, Math.floor(qty) || 1))
  }

  private saveCart(items: CartItem[]) {
    this.save('cart', this.cartItems, items)
  }

  private saveWishlist(items: ShopItem[]) {
    this.save('wishlist', this.wishlistItems, items)
  }

  private save<T>(key: string, state: WritableSignal<T[]>, value: T[]) {
    state.set(value)
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch (error) {
      // storage full or blocked: the shop still works until the page closes
      console.error(`Could not save the ${key}`, error)
    }
  }
}
