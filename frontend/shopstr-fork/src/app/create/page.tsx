import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/utils/auth";
import ListingForm from "@/components/ListingForm";

export default async function CreateListingPage() {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/");
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-center mb-2">
          Publica tu producto o servicio
        </h1>
        <p className="text-center text-gray-500">
          En Tianguis Bitcoin Mérida • Pagos con Lightning ⚡
        </p>
      </div>

      <ListingForm
        defaultLocation="Mérida, Yucatán, México"
        onSuccess={(eventId) => {
          window.location.href = `/product/${eventId}`;
        }}
      />
    </div>
  );
}
