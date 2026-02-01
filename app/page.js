"use client";

export default function Home() {
  async function buyProduct() {
    console.log("Buying product");
    const res = await fetch("/api/checkout", {
      method: "POST",
    });

    const data = await res.json();
    console.log("Response Data is:", data);
    window.location.href = data.url;
  }

  return (
    <main style={{ padding: 40 }}>
      <h1>iPhone 15</h1>
      <p>Price: ₹999</p>

      <button onClick={buyProduct}>Buy Now</button>
    </main>
  );
}
