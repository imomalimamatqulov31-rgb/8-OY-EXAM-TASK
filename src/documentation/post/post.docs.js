module.exports = {
  paths: {

    // =========================
    // AUTH
    // =========================

    "/api/auth/register": {
      post: {
        summary: "Register new user",
        tags: ["Auth"],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/Register" },
            },
          },
        },
        responses: {
          201: { description: "User registered successfully" },
          400: { description: "User already exists / validation error" },
        },
      },
    },

    "/api/auth/verify": {
      post: {
        summary: "Verify user OTP",
        tags: ["Auth"],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/VerifyOTP" },
            },
          },
        },
        responses: {
          200: { description: "User verified successfully" },
          400: { description: "Invalid or expired OTP" },
          404: { description: "User not found" },
        },
      },
    },

    "/api/auth/resend-otp": {
      post: {
        summary: "Resend OTP",
        tags: ["Auth"],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/ResendOTP" },
            },
          },
        },
        responses: {
          200: { description: "OTP resent successfully" },
          404: { description: "User not found" },
        },
      },
    },

    "/api/auth/forgot-password": {
      post: {
        summary: "Send reset password OTP",
        tags: ["Auth"],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/ForgotPassword" },
            },
          },
        },
        responses: {
          200: { description: "Reset OTP sent" },
          404: { description: "User not found" },
        },
      },
    },

    "/api/auth/reset-password": {
      post: {
        summary: "Reset password",
        tags: ["Auth"],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/ResetPassword" },
            },
          },
        },
        responses: {
          200: { description: "Password updated successfully" },
          400: { description: "Invalid OTP / expired OTP" },
          404: { description: "User not found" },
        },
      },
    },

    "/api/auth/login": {
      post: {
        summary: "Login user",
        tags: ["Auth"],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/Login" },
            },
          },
        },
        responses: {
          200: { description: "Login success + access token" },
          400: { description: "Invalid credentials" },
        },
      },
    },

    "/api/auth/refresh": {
      post: {
        summary: "Refresh access token",
        tags: ["Auth"],
        responses: {
          200: { description: "New access token generated" },
          403: { description: "Invalid refresh token" },
        },
      },
    },

    "/api/auth/profile/{id}": {
      put: {
        summary: "Update user profile",
        tags: ["Auth"],
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            schema: { type: "integer" },
          },
        ],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { type: "object" },
            },
          },
        },
        responses: {
          200: { description: "Profile updated" },
          404: { description: "User not found" },
        },
      },

      delete: {
        summary: "Delete user profile",
        tags: ["Auth"],
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            schema: { type: "integer" },
          },
        ],
        responses: {
          200: { description: "Profile deleted" },
          404: { description: "User not found" },
        },
      },
    },

    // =========================
    // CATEGORY (ADDED)
    // =========================

    "/api/categories/create": {
      post: {
        summary: "Create category",
        tags: ["Category"],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  category_name: {
                    type: "string",
                    example: "Electronics"
                  },
                  description: {
                    type: "string",
                    example: "Electronic products"
                  }
                },
                required: ["category_name"]
              }
            }
          }
        },
        responses: {
          201: { description: "Category created successfully" },
          400: { description: "Validation error" }
        }
      }
    },

    "/api/categories/{id}": {
      get: {
        summary: "Get category by id",
        tags: ["Category"],
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            schema: { type: "integer" }
          }
        ],
        responses: {
          200: { description: "Category found" },
          404: { description: "Category not found" }
        }
      },

      put: {
        summary: "Update category",
        tags: ["Category"],
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            schema: { type: "integer" }
          }
        ],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object"
              }
            }
          }
        },
        responses: {
          200: { description: "Category updated" },
          404: { description: "Category not found" }
        }
      },

      delete: {
        summary: "Delete category",
        tags: ["Category"],
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            schema: { type: "integer" }
          }
        ],
        responses: {
          200: { description: "Category deleted" },
          404: { description: "Category not found" }
        }
      }
    },
       "/api/products/create": {
      post: {
        summary: "Create product",
        tags: ["Product"],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  product_name: {
                    type: "string",
                    example: "iPhone 15"
                  },
                  product_price: {
                    type: "number",
                    example: 1200
                  },
                  product_image: {
                    type: "string",
                    example: "image.jpg"
                  },
                  category_id: {
                    type: "integer",
                    example: 1
                  },
                  quantity: {
                    type: "integer",
                    example: 1
                  }
                },
                required: ["product_name", "product_price", "category_id"]
              }
            }
          }
        },
        responses: {
          201: { description: "Product created successfully" },
          400: { description: "Validation error" }
        }
      }
    },

    // =========================
    // GET ALL / ONE PRODUCT
    // =========================
    "/api/products/{id}": {
      get: {
        summary: "Get product by id or all products",
        tags: ["Product"],
        parameters: [
          {
            name: "id",
            in: "path",
            required: false,
            schema: { type: "integer" }
          }
        ],
        responses: {
          200: { description: "Product data returned" },
          404: { description: "Product not found" }
        }
      }
    },

    // =========================
    // UPDATE PRODUCT
    // =========================
    "/api/products/update/{id}": {
      put: {
        summary: "Update product",
        tags: ["Product"],
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            schema: { type: "integer" }
          }
        ],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object"
              }
            }
          }
        },
        responses: {
          200: { description: "Product updated successfully" },
          404: { description: "Product not found" }
        }
      }
    },

    // =========================
    // DELETE PRODUCT
    // =========================
    "/api/products/delete/{id}": {
      delete: {
        summary: "Delete product",
        tags: ["Product"],
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            schema: { type: "integer" }
          }
        ],
        responses: {
          200: { description: "Product deleted successfully" },
          404: { description: "Product not found" }
        }
      }
    },

    // =========================
    // FIND / SEARCH PRODUCT
    // =========================
    "/api/products/search": {
      get: {
        summary: "Search products",
        tags: ["Product"],
        parameters: [
          {
            name: "search",
            in: "query",
            required: false,
            schema: {
              type: "string",
              example: "iphone"
            }
          }
        ],
        responses: {
          200: { description: "Search results returned" }
        }
      }
    },
     "/api/address/create": {
      post: {
        summary: "Create address",
        tags: ["Address"],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  country: {
                    type: "string",
                    example: "Uzbekistan"
                  },
                  city: {
                    type: "string",
                    example: "Tashkent"
                  },
                  street: {
                    type: "string",
                    example: "Amir Temur street"
                  },
                  postal_code: {
                    type: "string",
                    example: "100000"
                  }
                },
                required: ["country", "city", "street"]
              }
            }
          }
        },
        responses: {
          201: { description: "Address created successfully" },
          400: { description: "Validation error" }
        }
      }
    },

    // =========================
    // GET ADDRESS (ALL / ONE)
    // =========================
    "/api/address/{id}": {
      get: {
        summary: "Get address by id or all addresses",
        tags: ["Address"],
        parameters: [
          {
            name: "id",
            in: "path",
            required: false,
            schema: {
              type: "integer"
            }
          }
        ],
        responses: {
          200: { description: "Address data returned" },
          404: { description: "Address not found" }
        }
      }
    },

    // =========================
    // UPDATE ADDRESS
    // =========================
    "/api/address/update/{id}": {
      put: {
        summary: "Update address",
        tags: ["Address"],
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            schema: {
              type: "integer"
            }
          }
        ],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object"
              }
            }
          }
        },
        responses: {
          200: { description: "Address updated successfully" },
          404: { description: "Address not found" }
        }
      }
    },

    // =========================
    // DELETE ADDRESS
    // =========================
    "/api/address/delete/{id}": {
      delete: {
        summary: "Delete address",
        tags: ["Address"],
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            schema: {
              type: "integer"
            }
          }
        ],
        responses: {
          200: { description: "Address deleted successfully" },
          404: { description: "Address not found" }
        }
      }
    },
    "/api/order/create": {
  post: {
    summary: "Create or update cart (order)",
    tags: ["Order"],
    security: [{ BearerAuth: [] }],
    requestBody: {
      required: true,
      content: {
        "application/json": {
          schema: {
            type: "object",
            properties: {
              productId: {
                type: "integer",
                example: 1
              },
              addressId: {
                type: "integer",
                example: 1
              },
              paymentMethod: {
                type: "string",
                example: "cash"
              },
              quantity: {
                type: "integer",
                example: 1
              }
            },
            required: ["productId", "addressId", "paymentMethod"]
          }
        }
      }
    },
    responses: {
      200: { description: "Cart updated successfully" },
      401: { description: "Unauthorized" },
      404: { description: "Product or Address not found" }
    }
  }
},

"/api/order/my": {
  get: {
    summary: "Get my orders",
    tags: ["Order"],
    security: [{ BearerAuth: [] }],
    responses: {
      200: { description: "My orders list" },
      401: { description: "Unauthorized" }
    }
  }
},

"/api/order/{id}": {
  put: {
    summary: "Update order",
    tags: ["Order"],
    security: [{ BearerAuth: [] }],
    parameters: [
      {
        name: "id",
        in: "path",
        required: true,
        schema: { type: "integer" }
      }
    ],
    requestBody: {
      required: true,
      content: {
        "application/json": {
          schema: {
            type: "object",
            example: {
              quantity: 2,
              status: "pending"
            }
          }
        }
      }
    },
    responses: {
      200: { description: "Order updated successfully" },
      404: { description: "Order not found" }
    }
  },

  delete: {
    summary: "Delete order",
    tags: ["Order"],
    security: [{ BearerAuth: [] }],
    parameters: [
      {
        name: "id",
        in: "path",
        required: true,
        schema: { type: "integer" }
      }
    ],
    responses: {
      200: { description: "Order deleted successfully" },
      404: { description: "Order not found" }
    }
  }
},
"/api/payment/create": {
  post: {
    summary: "Create payment for order",
    tags: ["Payment"],
    security: [{ BearerAuth: [] }],
    requestBody: {
      required: true,
      content: {
        "application/json": {
          schema: {
            type: "object",
            properties: {
              orderId: {
                type: "integer",
                example: 1
              },
              transactionId: {
                type: "string",
                example: "trx_123456"
              },
              provider: {
                type: "string",
                enum: ["payme", "click", "cash"],
                example: "payme"
              },
              amount: {
                type: "number",
                example: 60000
              }
            },
            required: ["orderId", "transactionId", "provider", "amount"]
          }
        }
      }
    },
    responses: {
      201: { description: "Payment created successfully" },
      400: { description: "Invalid payment amount / transaction exists" },
      404: { description: "Order not found" }
    }
  }
},

"/api/payment/all": {
  get: {
    summary: "Get all payments",
    tags: ["Payment"],
    security: [{ BearerAuth: [] }],
    responses: {
      200: { description: "Payments list" }
    }
  }
},

"/api/payment/{id}": {
  get: {
    summary: "Get single payment",
    tags: ["Payment"],
    security: [{ BearerAuth: [] }],
    parameters: [
      {
        name: "id",
        in: "path",
        required: true,
        schema: { type: "integer" }
      }
    ],
    responses: {
      200: { description: "Payment found" },
      404: { description: "Payment not found" }
    }
  }
},

"/api/payment/update/{id}": {
  put: {
    summary: "Update payment status",
    tags: ["Payment"],
    security: [{ BearerAuth: [] }],
    parameters: [
      {
        name: "id",
        in: "path",
        required: true,
        schema: { type: "integer" }
      }
    ],
    requestBody: {
      required: true,
      content: {
        "application/json": {
          schema: {
            type: "object",
            properties: {
              state: {
                type: "string",
                enum: ["pending", "paid", "cancelled", "failed"],
                example: "paid"
              }
            },
            required: ["state"]
          }
        }
      }
    },
    responses: {
      200: { description: "Payment updated successfully" },
      400: { description: "state is required" },
      404: { description: "Payment not found" }
    }
  }
},

"/api/payment/delete/{id}": {
  delete: {
    summary: "Delete payment",
    tags: ["Payment"],
    security: [{ BearerAuth: [] }],
    parameters: [
      {
        name: "id",
        in: "path",
        required: true,
        schema: { type: "integer" }
      }
    ],
    responses: {
      200: { description: "Payment deleted successfully" },
      404: { description: "Payment not found" }
    }
  }
}

  }
};