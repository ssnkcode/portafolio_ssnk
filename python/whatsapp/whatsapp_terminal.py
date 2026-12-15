#!/usr/bin/env python3
"""
Receptor simple de mensajes WhatsApp - Solo muestra mensajes entrantes en pantalla
"""

import sys

# Forzar UTF-8 para que los emojis funcionen en Windows
sys.stdout.reconfigure(encoding='utf-8', errors='replace')

from wars import WhatsApp, Message

def main():
    print("🚀 Iniciando receptor WhatsApp...")
    print("📱 Escanea el código QR con tu WhatsApp cuando aparezca\n")
    
    # Conectar a WhatsApp
    wa = WhatsApp()
    wa.connect()
    wa.wait_until_ready()
    
    print("✅ ¡Conectado! Esperando mensajes...\n")
    
    @wa.on_message
    def mostrar(msg: Message):
        if not msg.is_from_me:
            print(f"\n{'='*50}")
            print(f"📱 De: {msg.sender_name or msg.chat}")
            print(f"💬 Mensaje: {msg.text}")
            print(f"🕒 {msg.timestamp}")
            print(f"{'='*50}\n")
    
    try:
        wa.run_forever()
    except KeyboardInterrupt:
        print("\n\n👋 ¡Hasta luego!")

if __name__ == "__main__":
    main()