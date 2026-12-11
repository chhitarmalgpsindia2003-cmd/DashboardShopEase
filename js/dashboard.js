const user = JSON.parse(localStorage.getItem("shopease_current_user") || "null");
if (!user) location.replace("login.html");
else {
  document.getElementById("dash-name").textContent = user.name.split(" ")[0];
  const initialOrders = [
    {id:"#SE-1048",customer:"Aarav Sharma",date:"10 Dec 2026",amount:4998,status:"Delivered"},
    {id:"#SE-1047",customer:"Priya Mehta",date:"10 Dec 2026",amount:3199,status:"Processing"},
    {id:"#SE-1046",customer:"Kabir Singh",date:"09 Dec 2026",amount:1899,status:"Delivered"},
    {id:"#SE-1045",customer:"Ananya Rao",date:"08 Dec 2026",amount:2499,status:"Pending"},
    {id:"#SE-1044",customer:"Rohan Das",date:"07 Dec 2026",amount:6298,status:"Delivered"}
  ];
  const key = "shopease_demo_orders";
  let orders = JSON.parse(localStorage.getItem(key) || "null") || initialOrders;
  localStorage.setItem(key, JSON.stringify(orders));
  const render = () => {
    document.getElementById("orders-body").innerHTML = orders.map(order => `<tr><td><b>${order.id}</b></td><td>${order.customer}</td><td>${order.date}</td><td>₹${Number(order.amount).toLocaleString("en-IN")}</td><td><span class="status ${order.status === "Pending" ? "pending" : ""}">${order.status}</span></td></tr>`).join("");
    document.getElementById("orders").textContent = orders.length.toLocaleString("en-IN");
    document.getElementById("revenue").textContent = "₹" + orders.reduce((sum, order) => sum + Number(order.amount), 0).toLocaleString("en-IN");
    document.getElementById("customers").textContent = (Math.max(0, orders.length - 1) + 1248).toLocaleString("en-IN");
  };
  render();
  document.getElementById("add-order").addEventListener("click", () => {
    const names = ["Meera Joshi","Dev Patel","Ishita Verma","Arjun Nair"];
    const amount = [1299,1899,2499,3199,4998][Math.floor(Math.random()*5)];
    orders.unshift({id:"#SE-"+(1049 + orders.length - 5),customer:names[Math.floor(Math.random()*names.length)],date:new Date().toLocaleDateString("en-IN",{day:"2-digit",month:"short",year:"numeric"}),amount,status:"Processing"});
    localStorage.setItem(key, JSON.stringify(orders)); render();
  });
}
