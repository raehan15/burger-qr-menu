// Generate placeholder images
function generatePlaceholderImages() {
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  canvas.width = 400;
  canvas.height = 300;

  const images = [
    {
      name: "classic-burger.jpg",
      colors: ["#8B4513", "#D2691E", "#228B22", "#FF6347"],
    },
    {
      name: "double-flame.jpg",
      colors: ["#8B4513", "#FF4500", "#FFD700", "#32CD32"],
    },
    {
      name: "spicy-inferno.jpg",
      colors: ["#DC143C", "#FF4500", "#8B4513", "#228B22"],
    },
    { name: "flame-fries.jpg", colors: ["#FFD700", "#FFA500", "#F4A460"] },
    { name: "onion-rings.jpg", colors: ["#DEB887", "#CD853F", "#F5DEB3"] },
    { name: "craft-soda.jpg", colors: ["#4169E1", "#87CEEB", "#FFD700"] },
    { name: "milkshake.jpg", colors: ["#FFF8DC", "#F5DEB3", "#DDA0DD"] },
  ];

  images.forEach(({ name, colors }) => {
    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Create gradient background
    const gradient = ctx.createLinearGradient(
      0,
      0,
      canvas.width,
      canvas.height
    );
    colors.forEach((color, index) => {
      gradient.addColorStop(index / (colors.length - 1), color);
    });

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Add some geometric shapes for visual interest
    ctx.fillStyle = "rgba(255, 255, 255, 0.1)";
    ctx.beginPath();
    ctx.arc(canvas.width * 0.7, canvas.height * 0.3, 80, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "rgba(0, 0, 0, 0.1)";
    ctx.beginPath();
    ctx.arc(canvas.width * 0.3, canvas.height * 0.7, 60, 0, Math.PI * 2);
    ctx.fill();

    // Add text
    ctx.fillStyle = "rgba(255, 255, 255, 0.8)";
    ctx.font = "bold 24px Arial";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(
      name.replace(".jpg", "").replace("-", " ").toUpperCase(),
      canvas.width / 2,
      canvas.height / 2
    );

    // Convert to blob and create object URL
    canvas.toBlob(
      (blob) => {
        const url = URL.createObjectURL(blob);
        const img = document.querySelector(`img[src*="${name}"]`);
        if (img) {
          img.src = url;
        }
      },
      "image/jpeg",
      0.8
    );
  });
}

// Call when DOM is loaded
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", generatePlaceholderImages);
} else {
  generatePlaceholderImages();
}
