import { notFound } from "next/navigation";
import { nip19 } from "nostr-tools";
import MerchantProfile from "@/components/MerchantProfile";
import {
  fetchMerchantByNpub,
  fetchMerchantListings,
} from "@/lib/utils/product";

interface Props {
  params: Promise<{ npub: string }>;
}

export default async function MerchantPage({ params }: Props) {
  const { npub } = await params;

  let pubkey: string;
  try {
    const decode = nip19.decode(npub);
    if (decode.type !== "npub") {
      notFound();
    }
    pubkey = decode.data;
  } catch {
    pubkey = npub;
  }

  const merchant = await fetchMerchantByNpub(npub);
  const listings = await fetchMerchantListings(pubkey);

  if (!merchant) notFound();

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <MerchantProfile merchant={merchant} listings={listings} />
    </div>
  );
}
