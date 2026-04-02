const products = [
  { id: 1, name: "iPhone 15", price: 1200, sale: 10, isStock: true, image: "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcQ-7aCiAyz1K3xHiWJeG2pZq6t_nCYhu_1OFFJ5MB1KcpX7KSEUcFwb5BUaOKxsGwo_qXgXZgXnQQ-K14B5FvWMMABQCz5wMrbxW60pmgkE7reDun6ZKh7XzY4eaBRIZYgA5jmWqPo&usqp=CAc" },
  { id: 2, name: "MacBook Air", price: 1500, sale: 0, isStock: false, image: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcSDAfv_1jxA3pkL8sRCML8RNuPKRB0rspGxCwkwcuP40BDygghs6r-P1SCZu3aFXCcRHTDNh0GkZnNmMaPsL2xFSOQDCJ6_Cp4N3JSVR0f0M9GRLyg_x3rxJIHcVKP0wHeTrYnE4g&usqp=CAc" },
  { id: 3, name: "iPad Pro", price: 1000, sale: 5, isStock: true, image: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcRhg_bVzysUcEZr11j-HiKwIpnfCDZ9cIsr_x1Cfb7adKQAyuWrGLxvd945WTvKt0mdjjE63C-cSkY07h2UtHqwYwrGTxlYSlFEYhDS-BxUCnpztJG3WlRUQ01MTJdGILEaNdPf4Q&usqp=CAc" },
  { id: 4, name: "Apple Watch", price: 400, sale: 15, isStock: true, image:"https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcQojpejLaUdnNe4zrJ5BPU-bzohGLhVXc_TxG9p-okBv9tO5umc-M4u4PoNss8rQMU-EfNivil8vHa16hy6BqiW7enOqyvHt50zZS21GZwYrBiJ1W7I&usqp=CAc" },
  { id: 5, name: "AirPods Pro", price: 250, sale: 0, isStock: true, image:"https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcTYGJ_6TxiIKl11M6G4eycqEVeCjQ0wMsV_OduQK6FEKkBDsipZ4nsSqEIhoqasoc5Toe7lv2s_Wco3kANhZIziB89_rE1ZD_yXlx6dq61pgtUrvCd0xUWNvIjIODp4n9cXd--w8Bc&usqp=CAc" },
  { id: 6, name: "iMac", price: 2000, sale: 20, isStock: false, image:"https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcTYGJ_6TxiIKl11M6G4eycqEVeCjQ0wMsV_OduQK6FEKkBDsipZ4nsSqEIhoqasoc5Toe7lv2s_Wco3kANhZIziB89_rE1ZD_yXlx6dq61pgtUrvCd0xUWNvIjIODp4n9cXd--w8Bc&usqp=CAc" },
  { id: 7, name: "MacBook Pro", price: 2200, sale: 10, isStock: true, image:"https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcRhg_bVzysUcEZr11j-HiKwIpnfCDZ9cIsr_x1Cfb7adKQAyuWrGLxvd945WTvKt0mdjjE63C-cSkY07h2UtHqwYwrGTxlYSlFEYhDS-BxUCnpztJG3WlRUQ01MTJdGILEaNdPf4Q&usqp=CAc" },
  { id: 8, name: "HomePod", price: 300, sale: 5, isStock: true, image:"https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcQojpejLaUdnNe4zrJ5BPU-bzohGLhVXc_TxG9p-okBv9tO5umc-M4u4PoNss8rQMU-EfNivil8vHa16hy6BqiW7enOqyvHt50zZS21GZwYrBiJ1W7I&usqp=CAc" },
  { id: 9, name: "iPhone 14", price: 900, sale: 0, isStock: true, image:"https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcQ-7aCiAyz1K3xHiWJeG2pZq6t_nCYhu_1OFFJ5MB1KcpX7KSEUcFwb5BUaOKxsGwo_qXgXZgXnQQ-K14B5FvWMMABQCz5wMrbxW60pmgkE7reDun6ZKh7XzY4eaBRIZYgA5jmWqPo&usqp=CAc" },
  { id: 10, name: "Mac Mini", price: 800, sale: 0, isStock: false, image:"https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcQ-7aCiAyz1K3xHiWJeG2pZq6t_nCYhu_1OFFJ5MB1KcpX7KSEUcFwb5BUaOKxsGwo_qXgXZgXnQQ-K14B5FvWMMABQCz5wMrbxW60pmgkE7reDun6ZKh7XzY4eaBRIZYgA5jmWqPo&usqp=CAc" },
  { id: 11, name: "iPad Air", price: 600, sale: 10, isStock: true, image:"https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcTYGJ_6TxiIKl11M6G4eycqEVeCjQ0wMsV_OduQK6FEKkBDsipZ4nsSqEIhoqasoc5Toe7lv2s_Wco3kANhZIziB89_rE1ZD_yXlx6dq61pgtUrvCd0xUWNvIjIODp4n9cXd--w8Bc&usqp=CAc" },
  { id: 12, name: "Magic Keyboard", price: 120, sale: 0, isStock: true, image:"https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcTYGJ_6TxiIKl11M6G4eycqEVeCjQ0wMsV_OduQK6FEKkBDsipZ4nsSqEIhoqasoc5Toe7lv2s_Wco3kANhZIziB89_rE1ZD_yXlx6dq61pgtUrvCd0xUWNvIjIODp4n9cXd--w8Bc&usqp=CAc" }
];
const newPrice = products.map((val) => {
    if (val.sale > 0) {
        const randomPrice = Math.floor(Math.random() * (1500 - 100 + 1)) + 100
        return {...val, newprice: randomPrice}
    }
    return val
})
export default newPrice