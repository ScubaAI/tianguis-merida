"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { X, Upload, Plus } from "lucide-react";
import { toast } from "sonner";
import { CATEGORIES } from "@/types/category";
import type { ProductFormData } from "@/types/product";
import { useNostr } from "@/lib/hooks/useNostr";

interface ListingFormProps {
  initialData?: Partial<ProductFormData>;
  onSubmit?: (data: ProductFormData) => Promise<void>;
  isEditing?: boolean;
  defaultLocation?: string;
  onSuccess?: (eventId: string) => void;
}

export default function ListingForm({
  initialData,
  onSubmit,
  isEditing = false,
  defaultLocation = "Mérida, Yucatán, México",
  onSuccess,
}: ListingFormProps) {
  const router = useRouter();
  const { createListing, isConnected } = useNostr();
  const [isLoading, setIsLoading] = useState(false);
  const [images, setImages] = useState<string[]>(initialData?.images || []);
  const [specs, setSpecs] = useState<[string, string][]>(
    initialData?.specs || [],
  );
  const [newSpecKey, setNewSpecKey] = useState("");
  const [newSpecValue, setNewSpecValue] = useState("");
  const [formData, setFormData] = useState<ProductFormData>({
    title: initialData?.title || "",
    description: initialData?.description || "",
    price: initialData?.price || 0,
    currency: initialData?.currency || "sat",
    location: initialData?.location || defaultLocation,
    categories: initialData?.categories || [],
    specs: initialData?.specs || [],
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const data: ProductFormData = {
        ...formData,
        images,
        specs,
      };

      if (onSubmit) {
        await onSubmit(data);
      } else {
        if (!isConnected) {
          toast.error("Por favor conecta tu wallet Nostr primero");
          return;
        }

        const success = await createListing(data);
        if (success) {
          toast.success("¡Listing publicado exitosamente!");
          if (onSuccess) {
            onSuccess(data.title);
          } else {
            router.push('/');
          }
        } else {
          toast.error("Error al publicar el listing");
        }
      }
    } catch (error) {
      console.error("Error submitting:", error);
      toast.error("Error al publicar el listing");
    } finally {
      setIsLoading(false);
    }
  };
      } else {
        console.log("Form data ready for signing:", data);
        alert(
          "Listing ready! In production, this would create a NIP-99 event.",
        );
      }
    } catch (error) {
      console.error("Error submitting:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const addImage = () => {
    const url = prompt("Enter image URL:");
    if (url) setImages([...images, url]);
  };

  const removeImage = (idx: number) => {
    setImages(images.filter((_, i) => i !== idx));
  };

  const addSpec = () => {
    if (newSpecKey && newSpecValue) {
      setSpecs([...specs, [newSpecKey, newSpecValue]]);
      setNewSpecKey("");
      setNewSpecValue("");
    }
  };

  const removeSpec = (idx: number) => {
    setSpecs(specs.filter((_, i) => i !== idx));
  };

  const toggleCategory = (slug: string) => {
    setFormData((prev) => ({
      ...prev,
      categories: prev.categories?.includes(slug)
        ? prev.categories.filter((c) => c !== slug)
        : [...(prev.categories || []), slug],
    }));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-2xl">
      <div>
        <label className="block text-sm font-medium mb-2">
          Título del producto *
        </label>
        <input
          type="text"
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500"
          placeholder="Ej: Tamales de/chicharrón"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">Descripción *</label>
        <textarea
          value={formData.description}
          onChange={(e) =>
            setFormData({ ...formData, description: e.target.value })
          }
          className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 min-h-[150px]"
          placeholder="Describe tu producto en detalle..."
          required
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium mb-2">
            Precio (sats) *
          </label>
          <input
            type="number"
            value={formData.price}
            onChange={(e) =>
              setFormData({ ...formData, price: parseInt(e.target.value) || 0 })
            }
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500"
            placeholder="0"
            min="0"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-2">Moneda</label>
          <select
            value={formData.currency}
            onChange={(e) =>
              setFormData({ ...formData, currency: e.target.value })
            }
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500"
          >
            <option value="sat">Satoshis (sat)</option>
            <option value="BTC">Bitcoin (BTC)</option>
            <option value="MXN">Pesos MXN</option>
            <option value="USD">Dólares USD</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">Ubicación</label>
        <input
          type="text"
          value={formData.location}
          onChange={(e) =>
            setFormData({ ...formData, location: e.target.value })
          }
          className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500"
          placeholder="Mérida, Yucatán, México"
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">Categorías</label>
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.slug}
              type="button"
              onClick={() => toggleCategory(cat.slug)}
              className={`px-3 py-1 rounded-full text-sm transition-colors ${
                formData.categories?.includes(cat.slug)
                  ? "bg-green-600 text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              {cat.icon} {cat.name}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">Imágenes</label>
        <div className="grid grid-cols-4 gap-2 mb-2">
          {images.map((img, idx) => (
            <div
              key={idx}
              className="relative aspect-square rounded-lg overflow-hidden bg-gray-100"
            >
              <img
                src={img}
                alt={`Image ${idx + 1}`}
                className="object-cover w-full h-full"
              />
              <button
                type="button"
                onClick={() => removeImage(idx)}
                className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1"
              >
                <X className="w-3 h-3" />
              </button>
            </div>
          ))}
        </div>
        <button
          type="button"
          onClick={addImage}
          className="flex items-center gap-2 text-green-600 hover:text-green-700"
        >
          <Plus className="w-4 h-4" />
          Agregar imagen
        </button>
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">
          Especificaciones
        </label>
        <div className="space-y-2 mb-2">
          {specs.map((spec, idx) => (
            <div key={idx} className="flex items-center gap-2">
              <span className="font-medium">{spec[0]}:</span>
              <span>{spec[1]}</span>
              <button
                type="button"
                onClick={() => removeSpec(idx)}
                className="text-red-500"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
        <div className="flex gap-2">
          <input
            type="text"
            value={newSpecKey}
            onChange={(e) => setNewSpecKey(e.target.value)}
            placeholder="Clave"
            className="flex-1 px-3 py-2 border rounded-lg"
          />
          <input
            type="text"
            value={newSpecValue}
            onChange={(e) => setNewSpecValue(e.target.value)}
            placeholder="Valor"
            className="flex-1 px-3 py-2 border rounded-lg"
          />
          <button
            type="button"
            onClick={addSpec}
            className="px-4 py-2 bg-gray-100 rounded-lg hover:bg-gray-200"
          >
            Agregar
          </button>
        </div>
      </div>

      <div className="flex gap-4 pt-4">
        {!isConnected && (
          <div className="w-full text-center text-sm text-amber-600 mb-2">
            ⚠️ Conecta tu wallet Nostr para publicar listings
          </div>
        )}
        <button
          type="submit"
          disabled={isLoading || !isConnected}
          className="flex-1 bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading
            ? "Publicando..."
            : isEditing
              ? "Guardar cambios"
              : "Publicar listing"}
        </button>
        <button
          type="button"
          onClick={() => router.back()}
          className="px-6 py-3 border rounded-lg hover:bg-gray-50"
        >
          Cancelar
        </button>
      </div>
    </form>
  );
}
