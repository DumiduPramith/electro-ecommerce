import {CardItemInterface} from '../shared/shared.interface'

export const products: {[id: number]: CardItemInterface} = {
  1: {
    product_id: 1,
    product_img: '/assets/img/product01.png',
    category: 'laptop',
    product_name: 'Silver Laptop 13"',
    product_price: 100,
    old_price: 200,
    stars: 4,
  },
  2: {
    product_id: 2,
    product_img: '/assets/img/product05.png',
    category: 'accessories',
    product_name: 'Studio Headphones',
    product_price: 980,
    old_price: 1000,
    stars: 4,
  },
  3: {
    product_id: 3,
    product_img: '/assets/img/product02.png',
    category: 'accessories',
    product_name: 'Black Headphones',
    product_price: 720,
    old_price: 800,
  },
  4: {
    product_id: 4,
    product_img: '/assets/img/product03.png',
    category: 'laptop',
    product_name: 'Silver Laptop 15"',
    product_price: 850,
    stars: 4,
  },
  5: {
    product_id: 5,
    product_img: '/assets/img/product04.png',
    category: 'tablet',
    product_name: 'Slim Tablet 10"',
    product_price: 550,
    stars: 2,
  },
}
