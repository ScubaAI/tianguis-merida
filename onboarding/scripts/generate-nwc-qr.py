#!/usr/bin/env python3
"""
Generate QR code for NWC (Nostr Wallet Connect) string.

Usage:
    python generate-nwc-qr.py <nwc_string> [output_file]

Example:
    python generate-nwc-qr.py "nostr+walletconnect://..." nwc-qr.png
"""

import sys
import qrcode
from qrcode.image.styledpil import StyledPilImage
from qrcode.image.styles.moduledrawers import RoundedModuleDrawer
from qrcode.image.styles.colormasks import RadialGradiantColorMask

def generate_qr(nwc_string, output_file="nwc-qr.png"):
    """Generate a styled QR code for NWC string."""
    
    # Create QR code instance
    qr = qrcode.QRCode(
        version=1,
        error_correction=qrcode.constants.ERROR_CORRECT_H,
        box_size=10,
        border=4,
    )
    
    # Add data
    qr.add_data(nwc_string)
    qr.make(fit=True)
    
    # Create styled image
    img = qr.make_image(
        image_factory=StyledPilImage,
        module_drawer=RoundedModuleDrawer(),
        color_mask=RadialGradiantColorMask(
            center_color=(255, 165, 0),  # Orange (Bitcoin color)
            edge_color=(0, 0, 0)  # Black
        )
    )
    
    # Save image
    img.save(output_file)
    print(f"✅ QR code generated: {output_file}")
    print(f"📱 Scan this QR code with your wallet to connect")

def main():
    """Main function."""
    if len(sys.argv) < 2:
        print("Usage: python generate-nwc-qr.py <nwc_string> [output_file]")
        print("Example: python generate-nwc-qr.py 'nostr+walletconnect://...' nwc-qr.png")
        sys.exit(1)
    
    nwc_string = sys.argv[1]
    output_file = sys.argv[2] if len(sys.argv) > 2 else "nwc-qr.png"
    
    # Validate NWC string
    if not nwc_string.startswith("nostr+walletconnect://"):
        print("❌ Error: Invalid NWC string")
        print("NWC string must start with 'nostr+walletconnect://'")
        sys.exit(1)
    
    # Generate QR code
    try:
        generate_qr(nwc_string, output_file)
    except Exception as e:
        print(f"❌ Error generating QR code: {e}")
        sys.exit(1)

if __name__ == "__main__":
    main()
