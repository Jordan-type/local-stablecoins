export type TokenAddr = { mainnet: `0x${string}` | null; sepolia: `0x${string}` | null }
export type StableToken = { key: string; label: string; issuer: string; useCase: string; addresses: TokenAddr }

// 1) DEFINE STABLE_TOKENS FIRST
export const STABLE_TOKENS: StableToken[] = [
  { 
    key: 'cUSD', 
    label: 'cUSD', 
    issuer: 'Mento', 
    useCase: 'USD-pegged',
    addresses: { 
      mainnet: '0x765de816845861e75a25fca122bb6898b8b1282a', 
      sepolia: '0xdE9e4C3ce781b4bA68120d6261cbad65ce0aB00b' 
    }
  },
  { 
    key: 'cEUR', 
    label: 'cEUR', 
    issuer: 'Mento', 
    useCase: 'EUR-pegged',
    addresses: { 
      mainnet: '0xd8763cba276a3738e6de85b4b3bf5fded6d6ca73', 
      sepolia: '0xA99dC247d6b7B2E3ab48a1fEE101b83cD6aCd82a'
    }
  },
  { 
    key: 'cREAL', 
    label: 'cREAL', 
    issuer: 'Mento', 
    useCase: 'BRL-pegged',
    addresses: { 
      mainnet: '0xe8537a3d056da446677b9e9d6c5db704eaab4787',
      sepolia: '0x2294298942fdc79417DE9E0D740A4957E0e7783a' 
    }
  },
  { 
    key: 'eXOF', 
    label: 'eXOF', 
    issuer: 'Mento', 
    useCase: 'CFA Franc-pegged',
    addresses: { 
      mainnet: '0x73F93dcc49cB8A239e2032663e9475dd5ef29A08', 
      sepolia: '0x5505b70207aE3B826c1A7607F19F3Bf73444A082' }},
  { 
    key: 'cKES', 
    label: 'cKES', 
    issuer: 'Mento', useCase: 'KES-pegged',
    addresses: { 
      mainnet: '0x456a3D042C0DbD3db53D5489e98dFb038553B0d0', 
      sepolia: '0xC7e4635651E3e3Af82b61d3E23c159438daE3BbF' 
    }
  },
  { 
    key: 'PUSO', 
    label: 'PUSO', 
    issuer: 'Mento', 
    useCase: 'PHP-pegged',
    addresses: { 
      mainnet: '0x105d4A9306D2E55a71d2Eb95B81553AE1dC20d7B', 
      sepolia: '0x0352976d940a2C3FBa0C3623198947Ee1d17869E' 
    }},
  {
    key: 'cCOP', 
    label: 'cCOP', 
    issuer: 'Mento', 
    useCase: 'COP-pegged',
    addresses: { 
      mainnet: '0x8a567e2ae79ca692bd748ab832081c45de4041ea', 
      sepolia: '0x5F8d55c3627d2dc0a2B4afa798f877242F382F67' }
    },
  { 
    key: 'cGBP', 
    label: 'cGBP', 
    issuer: 'Mento', 
    useCase: 'GBP-pegged',
    addresses: { 
      mainnet: '0xCCF663b1fF11028f0b19058d0f7B674004a40746', 
      sepolia: '0x85F5181Abdbf0e1814Fc4358582Ae07b8eBA3aF3' 
    }
  },
  { 
    key: 'cCAD', 
    label: 'cCAD', 
    issuer: 'Mento', 
    useCase: 'CAD-pegged',
    addresses: { 
      mainnet: '0xff4Ab19391af240c311c54200a492233052B6325', 
      sepolia: '0xF151c9a13b78C84f93f50B8b3bC689fedc134F60' 
    }
  },
  { 
    key: 'cAUD', 
    label: 'cAUD', 
    issuer: 'Mento', 
    useCase: 'AUD-pegged',
    addresses: { 
      mainnet: '0x7175504C455076F15c04A2F90a8e352281F492F9', 
      sepolia: '0x5873Faeb42F3563dcD77F0fbbdA818E6d6DA3139'
     }
    },
  { 
    key: 'cZAR', 
    label: 'cZAR', 
    issuer: 'Mento', 
    useCase: 'ZAR-pegged',
    addresses: { 
      mainnet: '0x4c35853A3B4e647fD266f4de678dCc8fEC410BF6', 
      sepolia: '0x10CCfB235b0E1Ed394bACE4560C3ed016697687e' }
    },
  { 
    key: 'cGHS', 
    label: 'cGHS', 
    issuer: 'Mento', 
    useCase: 'GHS-pegged',
    addresses: { 
      mainnet: '0xfAeA5F3404bbA20D3cc2f8C4B0A888F55a3c7313', 
      sepolia: '0x5e94B8C872bD47BC4255E60ECBF44D5E66e7401C' }
    },
  { 
    key: 'cNGN', 
    label: 'cNGN', 
    issuer: 'Mento', 
    useCase: 'NGN-pegged',
    addresses: { 
      mainnet: '0xE2702Bd97ee33c88c8f6f92DA3B733608aa76F71', 
      sepolia: '0x3d5ae86F34E2a82771496D140daFAEf3789dF888' 
    }
  },
  { 
    key: 'cJPY', 
    label: 'cJPY', 
    issuer: 'Mento', 
    useCase: 'JPY-pegged',
    addresses: { 
      mainnet: '0xc45eCF20f3CD864B32D9794d6f76814aE8892e20', 
      sepolia: '0x85Bee67D435A39f7467a8a9DE34a5B73D25Df426' 
    }
  },
  { 
    key: 'cCHF', 
    label: 'cCHF', 
    issuer: 'Mento', 
    useCase: 'CHF-pegged',
    addresses: { 
      mainnet: '0xb55a79F398E759E43C95b979163f30eC87Ee131D', 
      sepolia: '0x284E9b7B623eAE866914b7FA0eB720C2Bb3C2980' 
    }
  },
  { 
    key: 'USDT', 
    label: 'USDT', 
    issuer: 'Tether', 
    useCase: 'USD stablecoin',
    addresses: { 
      mainnet: '0x48065fbbe25f71c9282ddf5e1cd6d6a887483d5e', 
      sepolia: '0xd077A400968890Eacc75cdc901F0356c943e4fDb' }
    },
  { 
    key: 'USDC', 
    label: 'USDC', 
    issuer: 'Circle', 
    useCase: 'USD stablecoin',
    addresses: { 
      mainnet: '0xceba9300f2b948710d2653dd7b07f33a8b32118c', 
      sepolia: null }
    },
  { 
    key: 'vEUR', 
    label: 'vEUR', 
    issuer: 'VNX', 
    useCase: 'EUR-pegged',
    addresses: { 
      mainnet: '0x9346f43c1588b6df1d52bdd6bf846064f92d9cba', 
      sepolia: null }
    },
  { 
    key: 'vGBP', 
    label: 'vGBP', 
    issuer: 'VNX', 
    useCase: 'GBP-pegged',
    addresses: { 
      mainnet: '0x7ae4265ecfc1f31bc0e112dfcfe3d78e01f4bb7f', 
      sepolia: null }
    },
  { 
    key: 'vCHF', 
    label: 'vCHF', 
    issuer: 'VNX', 
    useCase: 'CHF-pegged',
    addresses: { 
      mainnet: '0xc5ebea9984c485ec5d58ca5a2d376620d93af871', 
      sepolia: null }
    },
  { 
    key: 'USDM', 
    label: 'USDM', 
    issuer: 'Mountain Protocol', 
    useCase: 'Yield-bearing USD',
    addresses: { 
      mainnet: '0x59D9356E565Ab3A36dD77763Fc0d87fEaf85508C', 
      sepolia: null }},
  { 
    key: 'USDA', 
    label: 'USDA', 
    issuer: 'Angle', 
    useCase: 'Yield-bearing USD',
    addresses: { 
      mainnet: '0x0000206329b97DB379d5E1Bf586BbDB969C63274', 
      sepolia: null }
    },
  { 
    key: 'EURA', 
    label: 'EURA', 
    issuer: 'Angle', 
    useCase: 'Yield-bearing EUR',
    addresses: { 
      mainnet: '0xC16B81Af351BA9e64C1a069E3Ab18c244A1E3049', 
      sepolia: null }
    },
  { 
    key: 'USDGLO', 
    label: 'USDGLO', 
    issuer: 'Glo Foundation', 
    useCase: 'Impact stablecoin',
    addresses: { 
      mainnet: '0x4f604735c1cf31399c6e711d5962b2b3e0225ad3', 
      sepolia: null }
    },
  { 
    key: 'BRLA', 
    label: 'BRLA Digital', 
    issuer: 'BRLA', 
    useCase: 'BRL stablecoin',
    addresses: { 
      mainnet: '0xfecb3f7c54e2caae9dc6ac9060a822d47e053760', 
      sepolia: null }
    },
  { 
    key: 'COPM', label: 'COPM', 
    issuer: 'Minteo', 
    useCase: 'COP stablecoin',
    addresses: { 
      mainnet: '0xC92E8Fc2947E32F2B574CCA9F2F12097A71d5606', 
      sepolia: null }
    },
  { 
    key: 'G$', 
    label: 'GoodDollar G$', 
    issuer: 'GoodDollar', 
    useCase: 'UBI stablecoin',
    addresses: { 
      mainnet: '0x62b8b11039fcfe5ab0c56e502b1c372a3d2a9c7a', 
      sepolia: null 
    }
  },
]

// 2) THEN define helpers & core exports

// helper to find a token by key
export const findStableToken = (key: string) => STABLE_TOKENS.find((t) => t.key === key);

// convenience exports for the ones you care about most
export const CUSD_TOKEN = findStableToken("cUSD");
export const USDT_TOKEN = findStableToken("USDT");
export const USDC_TOKEN = findStableToken("USDC");

// You can treat CELO as "native" (no ERC-20 address)
export type CoreToken = {
  key: string;
  label: string;
  isNative: boolean;
  addresses: TokenAddr;
};

export const CORE_TOKENS: CoreToken[] = [
  {
    key: "CELO",
    label: "CELO",
    isNative: true,
    addresses: {
      mainnet: null,   // native
      sepolia: null,   // native
    },
  },
  {
    key: "cUSD",
    label: "cUSD",
    isNative: false,
    addresses: CUSD_TOKEN!.addresses,
  },
  {
    key: "USDC",
    label: "USDC",
    isNative: false,
    addresses: USDC_TOKEN!.addresses,
  },
  {
    key: "USDT",
    label: "USDT",
    isNative: false,
    addresses: USDT_TOKEN!.addresses,
  },
];