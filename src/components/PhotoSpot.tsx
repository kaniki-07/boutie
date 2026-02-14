import { useState } from "react";
import { Heart, ImagePlus } from "lucide-react";

interface PhotoSpotProps {
  index: number;
  src: string;
}

const PhotoSpot = ({ index, src }: PhotoSpotProps) => {
  const [image, setImage] = useState<string | null>(src);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setImage(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const rotations = [-3, 2, -2, 3, -1, 2];
  const rotation = rotations[index % rotations.length];

  return (
    <label
      className="group relative cursor-pointer block aspect-[4/5] rounded-xl overflow-hidden border-2 border-secondary 
        shadow-lg transition-all duration-500 ease-out
        hover:scale-105 hover:shadow-[0_0_30px_hsl(var(--valentine-pink)/0.5)] hover:border-primary
        hover:-translate-y-1"
      style={{ transform: `rotate(${rotation}deg)` }}
    >
      <input
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleImageChange}
      />

      {image ? (
        <img
          src={image}
          alt={`Memory ${index + 1}`}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
      ) : (
        <div
          className="w-full h-full bg-secondary/50 flex flex-col items-center justify-center gap-3 
          transition-colors duration-300 group-hover:bg-secondary/80"
        >
          <ImagePlus className="w-10 h-10 text-muted-foreground/60 group-hover:text-primary transition-colors duration-300" />
          <span className="text-sm text-muted-foreground/60 group-hover:text-primary transition-colors duration-300">
            Add photo
          </span>
        </div>
      )}

      {/* Romantic corner hearts */}
      <Heart
        className="absolute top-2 right-2 w-4 h-4 text-primary/40 group-hover:text-primary 
          transition-all duration-300 group-hover:scale-125 fill-primary/20 group-hover:fill-primary/60"
      />

      {/* Shimmer overlay on hover */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          background:
            "linear-gradient(90deg, transparent, hsl(var(--valentine-pink) / 0.15), transparent)",
          backgroundSize: "200% 100%",
          animation: "shimmer 1.5s infinite",
        }}
      />
    </label>
  );
};

export default PhotoSpot;
