import * as anchor from "@project-serum/anchor";
export const IDL: anchor.Idl = {
  "version": "0.1.0",
  "name": "launcheleven",
  "instructions": [
    {
      "name": "initMainState",
      "accounts": [
        {
          "name": "owner",
          "isMut": true,
          "isSigner": true
        },
        {
          "name": "feeRecipient",
          "isMut": true,
          "isSigner": false
        },
        {
          "name": "vault",
          "isMut": true,
          "isSigner": false
        },
        {
          "name": "mainState",
          "isMut": true,
          "isSigner": false
        },
        {
          "name": "systemProgram",
          "isMut": false,
          "isSigner": false
        }
      ],
      "args": []
    },
    {
      "name": "updateMainState",
      "accounts": [
        {
          "name": "owner",
          "isMut": true,
          "isSigner": true
        },
        {
          "name": "mainState",
          "isMut": true,
          "isSigner": false
        },
        {
          "name": "feeRecipient",
          "isMut": true,
          "isSigner": false
        },
        {
          "name": "newOwner",
          "isMut": true,
          "isSigner": false
        },
        {
          "name": "vault",
          "isMut": true,
          "isSigner": false
        },
        {
          "name": "systemProgram",
          "isMut": false,
          "isSigner": false
        }
      ],
      "args": [
        {
          "name": "input",
          "type": {
            "defined": "UpdateMainStateInput"
          }
        }
      ]
    },
    {
      "name": "createSingleLaunch",
      "accounts": [
        {
          "name": "creator",
          "isMut": true,
          "isSigner": true
        },
        {
          "name": "mainState",
          "isMut": true,
          "isSigner": false
        },
        {
          "name": "vault",
          "isMut": true,
          "isSigner": false
        },
        {
          "name": "baseMint",
          "isMut": false,
          "isSigner": false
        },
        {
          "name": "creatorBaseAta",
          "isMut": true,
          "isSigner": false
        },
        {
          "name": "reserverBaseAta",
          "isMut": true,
          "isSigner": false
        },
        {
          "name": "associatedTokenProgram",
          "isMut": false,
          "isSigner": false
        },
        {
          "name": "tokenProgram",
          "isMut": false,
          "isSigner": false
        },
        {
          "name": "systemProgram",
          "isMut": false,
          "isSigner": false
        }
      ],
      "args": [
        {
          "name": "input",
          "type": {
            "defined": "CreateSingleLaunchPoolInput"
          }
        }
      ]
    },
    {
      "name": "createSharedLaunch",
      "accounts": [
        {
          "name": "creator",
          "isMut": true,
          "isSigner": true
        },
        {
          "name": "mainState",
          "isMut": true,
          "isSigner": false
        },
        {
          "name": "poolState",
          "isMut": true,
          "isSigner": false
        },
        {
          "name": "baseMint",
          "isMut": false,
          "isSigner": false
        },
        {
          "name": "creatorBaseAta",
          "isMut": true,
          "isSigner": false
        },
        {
          "name": "reserverBaseAta",
          "isMut": true,
          "isSigner": false
        },
        {
          "name": "associatedTokenProgram",
          "isMut": false,
          "isSigner": false
        },
        {
          "name": "tokenProgram",
          "isMut": false,
          "isSigner": false
        },
        {
          "name": "systemProgram",
          "isMut": false,
          "isSigner": false
        }
      ],
      "args": [
        {
          "name": "input",
          "type": {
            "defined": "CreateSharedLaunchPoolInput"
          }
        }
      ]
    },
    {
      "name": "buy",
      "accounts": [
        {
          "name": "buyer",
          "isMut": true,
          "isSigner": true
        },
        {
          "name": "mainState",
          "isMut": true,
          "isSigner": false
        },
        {
          "name": "poolState",
          "isMut": true,
          "isSigner": false
        },
        {
          "name": "vault",
          "isMut": true,
          "isSigner": false
        },
        {
          "name": "baseMint",
          "isMut": false,
          "isSigner": false
        },
        {
          "name": "userInfo",
          "isMut": true,
          "isSigner": false
        },
        {
          "name": "systemProgram",
          "isMut": false,
          "isSigner": false
        }
      ],
      "args": [
        {
          "name": "input",
          "type": {
            "defined": "BuyInput"
          }
        }
      ]
    },
    {
      "name": "claim",
      "accounts": [
        {
          "name": "buyer",
          "isMut": true,
          "isSigner": true
        },
        {
          "name": "mainState",
          "isMut": true,
          "isSigner": false
        },
        {
          "name": "poolState",
          "isMut": true,
          "isSigner": false
        },
        {
          "name": "baseMint",
          "isMut": false,
          "isSigner": false
        },
        {
          "name": "reserverBaseAta",
          "isMut": true,
          "isSigner": false
        },
        {
          "name": "buyerBaseAta",
          "isMut": true,
          "isSigner": false
        },
        {
          "name": "userInfo",
          "isMut": true,
          "isSigner": false
        },
        {
          "name": "associatedTokenProgram",
          "isMut": false,
          "isSigner": false
        },
        {
          "name": "tokenProgram",
          "isMut": false,
          "isSigner": false
        },
        {
          "name": "systemProgram",
          "isMut": false,
          "isSigner": false
        }
      ],
      "args": []
    },
    {
      "name": "withdraw",
      "accounts": [
        {
          "name": "admin",
          "isMut": true,
          "isSigner": true
        },
        {
          "name": "mainState",
          "isMut": true,
          "isSigner": false
        },
        {
          "name": "vault",
          "isMut": true,
          "isSigner": false
        },
        {
          "name": "poolState",
          "isMut": true,
          "isSigner": false
        },
        {
          "name": "baseMint",
          "isMut": true,
          "isSigner": false
        },
        {
          "name": "reserverBaseAta",
          "isMut": true,
          "isSigner": false
        },
        {
          "name": "adminBaseAta",
          "isMut": true,
          "isSigner": false
        },
        {
          "name": "associatedTokenProgram",
          "isMut": false,
          "isSigner": false
        },
        {
          "name": "tokenProgram",
          "isMut": false,
          "isSigner": false
        },
        {
          "name": "systemProgram",
          "isMut": false,
          "isSigner": false
        }
      ],
      "args": []
    }
  ],
  "accounts": [
    {
      "name": "MainState",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "initialized",
            "type": "bool"
          },
          {
            "name": "owner",
            "type": "publicKey"
          },
          {
            "name": "feeRecipient",
            "type": "publicKey"
          },
          {
            "name": "vault",
            "type": "publicKey"
          },
          {
            "name": "tradingFee",
            "type": "u64"
          }
        ]
      }
    },
    {
      "name": "PoolState",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "owner",
            "type": "publicKey"
          },
          {
            "name": "baseMint",
            "type": "publicKey"
          },
          {
            "name": "pricePerSlot",
            "type": "u64"
          },
          {
            "name": "tokensPerSlot",
            "type": "u64"
          },
          {
            "name": "hardcap",
            "type": "u64"
          },
          {
            "name": "tokenLiq",
            "type": "u64"
          },
          {
            "name": "tokenShare",
            "type": "u64"
          },
          {
            "name": "endTime",
            "type": "i64"
          },
          {
            "name": "liquidity",
            "type": "u64"
          },
          {
            "name": "complete",
            "type": "bool"
          }
        ]
      }
    },
    {
      "name": "UserInfo",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "slot",
            "type": "u64"
          }
        ]
      }
    }
  ],
  "types": [
    {
      "name": "UpdateMainStateInput",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "tradingFee",
            "type": "u64"
          }
        ]
      }
    },
    {
      "name": "BuyInput",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "amount",
            "type": "u64"
          }
        ]
      }
    },
    {
      "name": "CreateSharedLaunchPoolInput",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "pricePerSlot",
            "type": "u64"
          },
          {
            "name": "tokensPerSlot",
            "type": "u64"
          },
          {
            "name": "hardcap",
            "type": "u64"
          },
          {
            "name": "tokenLiq",
            "type": "u64"
          },
          {
            "name": "tokenShare",
            "type": "u64"
          },
          {
            "name": "endTime",
            "type": "i64"
          }
        ]
      }
    },
    {
      "name": "CreateSingleLaunchPoolInput",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "solLiquidity",
            "type": "u64"
          },
          {
            "name": "tokenLiquidity",
            "type": "u64"
          }
        ]
      }
    }
  ],
  "events": [
    {
      "name": "CreateEvent",
      "fields": [
        {
          "name": "creator",
          "type": "publicKey",
          "index": false
        },
        {
          "name": "baseMint",
          "type": "publicKey",
          "index": false
        },
        {
          "name": "isShared",
          "type": "bool",
          "index": false
        },
        {
          "name": "tokenReserves",
          "type": "u64",
          "index": false
        },
        {
          "name": "solReserves",
          "type": "u64",
          "index": false
        },
        {
          "name": "timestamp",
          "type": "i64",
          "index": false
        }
      ]
    },
    {
      "name": "TradeEvent",
      "fields": [
        {
          "name": "user",
          "type": "publicKey",
          "index": false
        },
        {
          "name": "baseMint",
          "type": "publicKey",
          "index": false
        },
        {
          "name": "slotAmount",
          "type": "u64",
          "index": false
        },
        {
          "name": "solReserves",
          "type": "u64",
          "index": false
        },
        {
          "name": "timestamp",
          "type": "i64",
          "index": false
        }
      ]
    },
    {
      "name": "CompleteEvent",
      "fields": [
        {
          "name": "user",
          "type": "publicKey",
          "index": false
        },
        {
          "name": "baseMint",
          "type": "publicKey",
          "index": false
        },
        {
          "name": "timestamp",
          "type": "i64",
          "index": false
        }
      ]
    }
  ],
  "errors": [
    {
      "code": 6000,
      "name": "Uninitialized",
      "msg": "Uninitialized"
    },
    {
      "code": 6001,
      "name": "AlreadyInitialized",
      "msg": "AlreadyInitialized"
    },
    {
      "code": 6002,
      "name": "Unauthorised",
      "msg": "Unauthorised"
    },
    {
      "code": 6003,
      "name": "InsufficientFund",
      "msg": "Insufficient fund"
    },
    {
      "code": 6004,
      "name": "UnknownToken",
      "msg": "One token should be Sol"
    },
    {
      "code": 6005,
      "name": "BondingCurveIncomplete",
      "msg": "BondingCurve incomplete"
    },
    {
      "code": 6006,
      "name": "BondingCurveComplete",
      "msg": "BondingCurve complete"
    },
    {
      "code": 6007,
      "name": "BondingCurveExpired",
      "msg": "BondingCurve expired"
    },
    {
      "code": 6008,
      "name": "ExceedMaxBuyAmount",
      "msg": "Exceed max buy amount"
    },
    {
      "code": 6009,
      "name": "NoAdmin",
      "msg": "No admin"
    },
    {
      "code": 6010,
      "name": "NoMemeCoin",
      "msg": "No meme coin"
    }
  ],
  "metadata": {
    "address": "7GiE7Hr2BenLR5JcSoNNZQzStk9VmnHydTzdr1gDCnQv"
  }
};