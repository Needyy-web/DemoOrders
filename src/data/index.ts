import orderJson from './order.json'
import type { Order } from '../domain/order'

// Bundled training data, not a response from an external API.
export const order = orderJson as Order
