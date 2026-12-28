import {HttpClient} from '@angular/common/http'
import {Injectable} from '@angular/core'
import {map} from 'rxjs'
import {products} from 'src/app/user/DataApi/products.data'
import {ProductInterface} from '../model'

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  constructor(private http: HttpClient) {}

  url = 'api/product'

  // the mock api has one product page: put the chosen product's own data on it
  fetchDetails(productId: number) {
    return this.http.get<ProductInterface>(this.url).pipe(
      map((data): ProductInterface | undefined => {
        const {[productId]: card, ...others} = products
        return (
          card && {
            product_details: {
              ...data.product_details,
              productId,
              productName: card.product_name,
              productImage: card.product_img,
              productPrice: card.product_price,
              productOldPrice: card.old_price,
              productRating: card.stars ?? 0,
              productCategory: {
                0: {categoryName: card.category, categoryUrl: ''},
              },
            },
            related_products: others,
          }
        )
      })
    )
  }
}
