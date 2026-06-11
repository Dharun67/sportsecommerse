import gql from 'graphql-tag';

export const typeDefs = gql`
  type Product {
    _id: ID!
    name: String!
    slug: String!
    description: String!
    price: Float!
    originalPrice: Float
    discount: Int
    category: String!
    categoryData: Category
    images: [String!]!
    stock: Int!
    featured: Boolean!
    brand: String
    rating: Float
    reviews: Int
    createdAt: String!
  }

  type Category {
    _id: ID!
    name: String!
    slug: String!
    image: String!
    productCount: Int
  }

  type User {
    _id: ID!
    name: String!
    email: String!
    createdAt: String!
  }

  type CartItem {
    productId: ID!
    quantity: Int!
    product: Product
  }

  type Cart {
    _id: ID!
    userId: ID!
    items: [CartItem!]!
    total: Float!
    itemCount: Int!
  }

  type OrderItem {
    productId: ID!
    quantity: Int!
    product: Product
  }

  type ShippingAddress {
    name: String!
    phone: String!
    address: String!
    city: String!
    state: String!
    pincode: String!
  }

  type Order {
    _id: ID!
    userId: ID!
    items: [OrderItem!]!
    total: Float!
    status: String!
    shippingAddress: ShippingAddress!
    createdAt: String!
  }

  type Review {
    _id: ID!
    productId: ID!
    userId: ID!
    userName: String!
    rating: Int!
    comment: String!
    createdAt: String!
  }

  type AuthPayload {
    success: Boolean!
    user: User
    error: String
  }

  type ProductsResult {
    products: [Product!]!
    total: Int!
    hasMore: Boolean!
  }

  input ShippingAddressInput {
    name: String!
    phone: String!
    address: String!
    city: String!
    state: String!
    pincode: String!
  }

  input ProductFilterInput {
    category: String
    brand: String
    search: String
    minPrice: Float
    maxPrice: Float
    featured: Boolean
    onSale: Boolean
  }

  input ProductSortInput {
    field: String
    direction: String
  }

  type Query {
    # Products
    products(
      filter: ProductFilterInput
      sort: ProductSortInput
      limit: Int
      offset: Int
    ): ProductsResult!
    product(slug: String!): Product
    featuredProducts(limit: Int): [Product!]!
    
    # Categories
    categories: [Category!]!
    category(slug: String!): Category

    # Auth
    me: User

    # Cart (requires auth)
    cart: Cart

    # Orders (requires auth)
    orders: [Order!]!
    order(id: ID!): Order

    # Reviews
    reviews(productId: ID!): [Review!]!
  }

  type Mutation {
    # Auth
    signup(name: String!, email: String!, password: String!): AuthPayload!
    login(email: String!, password: String!): AuthPayload!
    logout: Boolean!

    # Cart (requires auth)
    addToCart(productId: ID!, quantity: Int!): Cart!
    updateCartItem(productId: ID!, quantity: Int!): Cart!
    removeFromCart(productId: ID!): Cart!
    clearCart: Boolean!

    # Orders (requires auth)
    createOrder(shippingAddress: ShippingAddressInput!): Order!

    # Wishlist (requires auth)
    addToWishlist(productId: ID!): [ID!]!
    removeFromWishlist(productId: ID!): [ID!]!

    # Reviews (requires auth)
    addReview(productId: ID!, rating: Int!, comment: String!): Review!
  }
`;
