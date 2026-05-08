export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  image: string;
  isNew?: boolean;
}

export const products: Product[] = [
  {
    id: "vanguard-elite-boots",
    name: "Vanguard Elite Boots",
    price: 120,
    description: "Engineered for speed and precision on the pitch. Features lightweight carbon fiber plates, aggressive stud configuration for explosive acceleration, and a dynamic fit collar for seamless support.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAIL8sxcUeud4Q9W4Z-MvzVDiGVQV1Ui12huf5FgRuX1qH8CwenXnzUfnsL97Yt33somM3CDTBq4iDCYb6Wn_baLYX8u80zG5vgsIAQV_GS9UbMuaTD2G-srvZMqGf1cNcdnmV3AuCbRrGNEC8ZqilTLnhKh3mu2gwQx7pzenb6GvTDxT-sKVIvEhZcbSEQi9A-KmFJgZR8-aMvbPCzykqbWwrRnaheHSqmv3Rht8jgJnTjh7MTvSbiDIied1Mo9uhf-k4zXosS96s",
    isNew: true,
  },
  {
    id: "aerostrike-pro-ball",
    name: "AeroStrike Pro Ball",
    price: 60,
    description: "FIFA Quality Pro certified aerodynamic match ball. Features thermal bonded seamless surface for a more predictable trajectory, better touch, and lower water uptake.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBiJPqLAxik5LDDSSuH6SSfvJDZWCP6Z645ugiwGU6R4s3JFYlWD5r6z7Y9s_NBt8ng2GwSMrhmky-l1P070nz0J2BcrXEFoClmdbLXZCEvxWmR4Qosu-7hsL5mJ9SYQaTAx4u2YizlIgYWbgoGK2NDL1rGdhZfpKyhOFVm-Rb927znctOKqxc0le4sFW9EHi3wfKsmbmF5G4A6LsOnStyvRGnit6ODRkWTBlLCuHV8XmfTIQcIngU1csEd7Vr2ZBJyTOp-JIr6ijA",
  },
  {
    id: "titan-grip-gloves",
    name: "Titan Grip Gloves",
    price: 85,
    description: "Superior grip and impact protection for elite keepers. Professional-grade latex offers exceptional grip in all weather conditions, while the negative cut provides a snug and secure fit.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBkpM6XS64N-t4FdJZAhmDKyPNgG6RKrObO7-fNec81290wiFvQVIdhSPengGbPmhAQpAQ2lVdMJt4aGXbQb46nLZkVMbRoPpZjwl8aUwTHMB4uknHYSsk1AXy_tYhEz1o8DWVJ3AHOfU4uQPZcKWi1tBiT41_8p69XJ8vAb6WS-Oa0YwcBbgtUngs10e0eMoFQBZUGw_ujuSBARKlL8lFiJ9TtgYvL8viyNnjUTKdGUMNDi_MO5GFZKXN9Hm5P_h6xvAX_z9kJqkE",
  }
];
