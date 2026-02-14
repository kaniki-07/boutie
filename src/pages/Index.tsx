import FloatingHearts from "@/components/FloatingHearts";
import PhotoSpot from "@/components/PhotoSpot";
import HeartButton from "@/components/HeartButton";

const Index = () => {
  return (
    <div
      className="relative min-h-screen overflow-hidden"
      style={{
        background:
          "linear-gradient(160deg, hsl(var(--valentine-deep)), hsl(var(--primary)), hsl(var(--valentine-pink)), hsl(var(--valentine-blush)))",
      }}
    >
      <FloatingHearts />

      <main className="relative z-10 max-w-5xl mx-auto px-4 py-12 md:py-20">
        {/* Title */}
        <header className="text-center mb-12">
          <h1 className="text-5xl md:text-7xl font-cursive text-primary-foreground drop-shadow-lg mb-3">
            Happy Valentine's Day
          </h1>
          <p className="text-lg md:text-xl text-primary-foreground/80 italic">
            A collection of our most beautiful moments
          </p>
        </header>

        {/* Top row - 3 photos */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 mb-6">
          {["/1.jpg", "/2.jpg", "/3.jpg"].map((src, ind) => (
            <PhotoSpot key={ind} index={ind} src={src} />
          ))}
        </div>

        {/* Heart button */}
        <HeartButton />

        {/* Bottom row - 3 photos */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 mt-6">
          {["/4.jpg", "/5.jpg", "/6.jpg"].map((src, ind) => (
            <PhotoSpot key={ind} index={ind + 3} src={src} />
          ))}
        </div>

        {/* Footer */}
        <footer className="text-center mt-16 pb-8">
          <p className="font-cursive text-3xl text-primary-foreground/70">
            Forever & Always
          </p>
        </footer>
      </main>
    </div>
  );
};

export default Index;
