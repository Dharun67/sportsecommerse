const GQL_URL = '/api/graphql';

export async function gql<T = any>(
  query: string,
  variables?: Record<string, any>
): Promise<T> {
  const res = await fetch(GQL_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ query, variables }),
    credentials: 'same-origin',
  });

  const json = await res.json();

  if (json.errors?.length) {
    const msg = json.errors[0].message;
    if (msg === 'UNAUTHENTICATED') throw new Error('Please login to continue');
    throw new Error(msg);
  }

  return json.data as T;
}

// ── Queries ──────────────────────────────────────────────────────────

export const PRODUCTS_QUERY = `
  query Products($filter: ProductFilterInput, $sort: ProductSortInput, $limit: Int, $offset: Int) {
    products(filter: $filter, sort: $sort, limit: $limit, offset: $offset) {
      products {
        _id slug name price originalPrice discount
        category images stock featured brand rating reviews
      }
      total hasMore
    }
  }
`;

export const PRODUCT_QUERY = `
  query Product($slug: String!) {
    product(slug: $slug) {
      _id slug name description price originalPrice discount
      category images stock featured brand rating reviews createdAt
      categoryData { _id name slug }
    }
  }
`;

export const FEATURED_PRODUCTS_QUERY = `
  query FeaturedProducts($limit: Int) {
    featuredProducts(limit: $limit) {
      _id slug name price originalPrice discount
      category images stock featured brand rating reviews
    }
  }
`;

export const CATEGORIES_QUERY = `
  query Categories {
    categories {
      _id name slug image productCount
    }
  }
`;

export const CATEGORY_QUERY = `
  query Category($slug: String!) {
    category(slug: $slug) {
      _id name slug image productCount
    }
  }
`;

export const ME_QUERY = `
  query Me {
    me {
      _id name email createdAt
    }
  }
`;

export const CART_QUERY = `
  query Cart {
    cart {
      _id total itemCount
      items {
        productId quantity
        product { _id slug name price originalPrice images stock }
      }
    }
  }
`;

export const ORDERS_QUERY = `
  query Orders {
    orders {
      _id total status createdAt
      items { productId quantity product { name images price } }
      shippingAddress { name phone address city state pincode }
    }
  }
`;

export const ORDER_QUERY = `
  query Order($id: ID!) {
    order(id: $id) {
      _id total status createdAt
      items { productId quantity product { name images price } }
      shippingAddress { name phone address city state pincode }
    }
  }
`;

export const REVIEWS_QUERY = `
  query Reviews($productId: ID!) {
    reviews(productId: $productId) {
      _id userName rating comment createdAt
    }
  }
`;

// ── Mutations ─────────────────────────────────────────────────────────

export const ADD_TO_CART_MUTATION = `
  mutation AddToCart($productId: ID!, $quantity: Int!) {
    addToCart(productId: $productId, quantity: $quantity) {
      _id total itemCount
      items { productId quantity product { _id slug name price images stock } }
    }
  }
`;

export const UPDATE_CART_ITEM_MUTATION = `
  mutation UpdateCartItem($productId: ID!, $quantity: Int!) {
    updateCartItem(productId: $productId, quantity: $quantity) {
      _id total itemCount
      items { productId quantity product { _id slug name price images stock } }
    }
  }
`;

export const REMOVE_FROM_CART_MUTATION = `
  mutation RemoveFromCart($productId: ID!) {
    removeFromCart(productId: $productId) {
      _id total itemCount
      items { productId quantity product { _id slug name price images stock } }
    }
  }
`;

export const CREATE_ORDER_MUTATION = `
  mutation CreateOrder($shippingAddress: ShippingAddressInput!) {
    createOrder(shippingAddress: $shippingAddress) {
      _id total status createdAt
      shippingAddress { name city }
    }
  }
`;

export const ADD_TO_WISHLIST_MUTATION = `
  mutation AddToWishlist($productId: ID!) {
    addToWishlist(productId: $productId)
  }
`;

export const REMOVE_FROM_WISHLIST_MUTATION = `
  mutation RemoveFromWishlist($productId: ID!) {
    removeFromWishlist(productId: $productId)
  }
`;

export const ADD_REVIEW_MUTATION = `
  mutation AddReview($productId: ID!, $rating: Int!, $comment: String!) {
    addReview(productId: $productId, rating: $rating, comment: $comment) {
      _id userName rating comment createdAt
    }
  }
`;
