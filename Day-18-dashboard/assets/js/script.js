const dashboardData = {

    revenue: 74890,
    orders: 1824,
    users: 1240,
    products: 386

};

function counter(id, target) {

    let count = 0;

    let speed = target / 100;

    let update = setInterval(() => {

        count += speed;

        if (count >= target) {

            count = target;
            clearInterval(update);

        }

        document.getElementById(id).innerText =
            Math.floor(count).toLocaleString();

    }, 20);

}

counter("revenue", dashboardData.revenue);
counter("orders", dashboardData.orders);
counter("users", dashboardData.users);
counter("products", dashboardData.products);

const orders = [

    {
        id: "#3021",
        customer: "Rahul Sharma",
        product: "MacBook Pro",
        amount: "₹1,52,000",
        status: "Completed"
    },

    {
        id: "#3022",
        customer: "Meet Patel",
        product: "iPhone 16",
        amount: "₹98,000",
        status: "Pending"
    },

    {
        id: "#3023",
        customer: "Amit Verma",
        product: "Gaming Headset",
        amount: "₹8,500",
        status: "Cancelled"
    },

    {
        id: "#3024",
        customer: "Priya Shah",
        product: "Apple Watch",
        amount: "₹45,999",
        status: "Completed"
    }

];

const tableBody = document.getElementById("tableBody");

orders.forEach(order => {

    let statusClass = "";

    if (order.status === "Completed") {

        statusClass = "success";

    }

    else if (order.status === "Pending") {

        statusClass = "pending";

    }

    else {

        statusClass = "cancelled";

    }

    tableBody.innerHTML += `

        <tr>

            <td>${order.id}</td>
            <td>${order.customer}</td>
            <td>${order.product}</td>
            <td>${order.amount}</td>

            <td>
                <span class="status ${statusClass}">
                    ${order.status}
                </span>
            </td>

        </tr>

    `;

});