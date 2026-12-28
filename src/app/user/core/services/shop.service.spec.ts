import {ShopItem, ShopService} from './shop.service'

const item = (id: number, price = 100, options = {}): ShopItem => ({
  id,
  name: 'Item ' + id,
  image: '',
  price,
  options,
})

describe('ShopService', () => {
  let shop: ShopService

  beforeEach(() => {
    localStorage.clear()
    shop = new ShopService()
  })
  afterEach(() => localStorage.clear())

  it('merges the same product and separates other options', () => {
    shop.addToCart(item(1))
    shop.addToCart(item(1), 2)
    shop.addToCart(item(1, 100, {size: 'S'}))
    expect(shop.cart().map((i) => i.qty)).toEqual([3, 1])
    expect(shop.cartCount()).toBe(4)
  })

  it('keeps the quantity between 1 and 99', () => {
    shop.addToCart(item(1))
    expect(shop.setQty(item(1), -5)).toBe(1)
    expect(shop.setQty(item(1), NaN)).toBe(1)
    expect(shop.setQty(item(1), 2.7)).toBe(2)
    expect(shop.setQty(item(1), 1000)).toBe(99)
    shop.setQty(item(1), 5)
    shop.addToCart(item(1), -3)
    expect(shop.cartCount()).toBe(6)
  })

  it('adds shipping and takes off the promo code', () => {
    expect(shop.total()).toBe(0)
    shop.addToCart(item(1, 19.99), 3)
    expect(shop.total()).toBe(69.97)
    expect(shop.applyPromo(' save10 ')).toBeTrue()
    expect(shop.discount()).toBe(6)
    expect(shop.total()).toBe(63.97)
    expect(shop.applyPromo('toString')).toBeFalse()
    expect(shop.total()).toBe(69.97)
  })

  it('moves items between cart and wishlist', () => {
    shop.addToCart(item(1))
    shop.moveToWishlist(item(1))
    expect([shop.cart().length, shop.wishlist().length]).toEqual([0, 1])
    shop.moveToCart(item(1))
    expect([shop.cart().length, shop.wishlist().length]).toEqual([1, 0])
  })

  it('places an order, empties the cart and remembers it', () => {
    shop.placeOrder({})
    expect(shop.orders().length).toBe(0)

    shop.addToCart(item(1), 2)
    shop.placeOrder({city: 'Kandy'})
    shop.addToCart(item(2))
    shop.placeOrder({})
    expect(shop.cart()).toEqual([])

    const reopened = new ShopService()
    expect(reopened.orders().map((o) => o.id)).toEqual([1002, 1001])
    expect(reopened.orders()[1].total).toBe(210)
  })

  it('starts empty when the saved data is broken', () => {
    localStorage.setItem('cart', '{broken')
    localStorage.setItem('wishlist', '{"a":1}')
    const reopened = new ShopService()
    expect(reopened.cart()).toEqual([])
    expect(reopened.wishlist()).toEqual([])
  })
})
