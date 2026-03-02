# Database Schema (MongoDB / Mongoose)

## 1) Admin
- `name: String`
- `email: String (unique)`
- `password: String (bcrypt hash)`
- `createdAt, updatedAt`

## 2) Product
- `name: String`
- `category: Enum[grocery, stationery]`
- `sku: String (unique)`
- `unit: String`
- `buyPrice: Number`
- `sellPrice: Number`
- `stockQty: Number`
- `reorderLevel: Number`
- `expiryDate: Date?`
- `isActive: Boolean`
- `createdAt, updatedAt`

## 3) CreditCustomer
- `name: String`
- `phone: String`
- `email: String?`
- `address: String?`
- `creditLimit: Number`
- `outstandingBalance: Number`
- `createdAt, updatedAt`

## 4) Sale
- `invoiceNo: String (unique)`
- `items: [{ product, name, quantity, unitPrice, lineTotal }]`
- `subtotal: Number`
- `discount: Number`
- `tax: Number`
- `total: Number`
- `paymentMode: Enum[cash, card, upi, credit]`
- `customer: ObjectId?` (CreditCustomer)
- `creditAmount: Number`
- `soldBy: ObjectId` (Admin)
- `createdAt, updatedAt`

## 5) Expense
- `title: String`
- `category: String`
- `amount: Number`
- `date: Date`
- `notes: String?`
- `createdBy: ObjectId` (Admin)
- `createdAt, updatedAt`

## Notes on Safety
- Uses Mongoose ORM to avoid raw query construction and reduce injection risk.
- Billing is transaction-wrapped to ensure stock and sales consistency.
