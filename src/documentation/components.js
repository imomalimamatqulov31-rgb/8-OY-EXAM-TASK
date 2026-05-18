module.exports = {
  components: {

    // =========================
    // SECURITY
    // =========================
    securitySchemes: {
      BearerAuth: {
        type: "http",
        scheme: "bearer",
        bearerFormat: "JWT",
      },
    },

    // =========================
    // SCHEMAS
    // =========================
    schemas: {

      // ================= AUTH =================
      Register: {
        type: "object",
        properties: {
          firstname: { type: "string", example: "Imomali" },
          lastname: { type: "string", example: "Aliyev" },
          email: { type: "string", format: "email", example: "test@gmail.com" },
          password: { type: "string", example: "12345678" },
        },
        required: ["firstname", "lastname", "email", "password"],
      },

      Login: {
        type: "object",
        properties: {
          email: { type: "string", example: "test@gmail.com" },
          password: { type: "string", example: "12345678" },
        },
        required: ["email", "password"],
      },

      VerifyOTP: {
        type: "object",
        properties: {
          email: { type: "string", example: "test@gmail.com" },
          otp: { type: "string", example: "123456" },
        },
        required: ["email", "otp"],
      },

      ForgotPassword: {
        type: "object",
        properties: {
          email: { type: "string", example: "test@gmail.com" },
        },
        required: ["email"],
      },

      ResetPassword: {
        type: "object",
        properties: {
          email: { type: "string", example: "test@gmail.com" },
          otp: { type: "string", example: "123456" },
          newPassword: { type: "string", example: "newpass123" },
        },
        required: ["email", "otp", "newPassword"],
      },

      // ================= CATEGORY =================
      Category: {
        type: "object",
        properties: {
          category_name: { type: "string", example: "Electronics" },
          description: { type: "string", example: "Electronic goods" },
        },
        required: ["category_name"],
      },

      // ================= PRODUCT =================
      Product: {
        type: "object",
        properties: {
          product_name: { type: "string", example: "iPhone 15" },
          product_price: { type: "number", example: 1200 },
          product_image: { type: "string", example: "iphone.jpg" },
          quantity: { type: "integer", example: 1 },
          categoryId: { type: "integer", example: 1 },
        },
        required: ["product_name", "product_price", "categoryId"],
      },

      // ================= ADDRESS =================
      Address: {
        type: "object",
        properties: {
          country: { type: "string", example: "Uzbekistan" },
          city: { type: "string", example: "Tashkent" },
          street: { type: "string", example: "Amir Temur street" },
          postal_code: { type: "string", example: "100000" },
        },
        required: ["country", "city", "street"],
      },

      // ================= ORDER =================
      Order: {
        type: "object",
        properties: {
          productId: { type: "integer", example: 1 },
          addressId: { type: "integer", example: 1 },
          paymentMethod: {
            type: "string",
            enum: ["cash", "card", "payme", "click"],
            example: "cash",
          },
          quantity: { type: "integer", example: 1 },
        },
        required: ["productId", "addressId", "paymentMethod"],
      },

      // ================= PAYMENT =================
      Payment: {
        type: "object",
        properties: {
          orderId: { type: "integer", example: 1 },
          transactionId: { type: "string", example: "trx_123456" },
          provider: {
            type: "string",
            enum: ["payme", "click", "cash"],
            example: "payme",
          },
          amount: { type: "number", example: 60000 },
          state: {
            type: "string",
            enum: ["pending", "paid", "cancelled", "failed"],
            example: "pending",
          },
        },
        required: ["orderId", "transactionId", "provider", "amount"],
      },
    },

    // =========================
    // PARAMETERS
    // =========================
    parameters: {

      IdParam: {
        name: "id",
        in: "path",
        required: true,
        schema: { type: "integer" },
        description: "Record ID",
        example: 1,
      },

      SearchQuery: {
        name: "search",
        in: "query",
        required: false,
        schema: { type: "string" },
        example: "iphone",
      },
    },
  },
};