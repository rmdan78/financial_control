import os
from dotenv import load_dotenv

load_dotenv()

XOR_KEY = os.getenv("XOR_KEY", "default_key")

def xor_cipher(text: str, key: str) -> str:
    """
    Applies XOR operation between text and key.
    Repeats key if text is longer.
    """
    result = []
    for i in range(len(text)):
        char_code = ord(text[i]) ^ ord(key[i % len(key)])
        result.append(chr(char_code))
    return "".join(result)

def encrypt(plaintext: str) -> str:
    """
    Encrypts plaintext using XOR and returns hex string.
    """
    if not plaintext:
        return ""
    cipher_text = xor_cipher(plaintext, XOR_KEY)
    # Convert to hex for safe storage
    return cipher_text.encode('utf-8').hex()

def decrypt(ciphertext_hex: str) -> str:
    """
    Decrypts hex string using XOR and returns plaintext.
    """
    if not ciphertext_hex:
        return ""
    try:
        # Convert hex back to bytes then string
        cipher_text = bytes.fromhex(ciphertext_hex).decode('utf-8')
        return xor_cipher(cipher_text, XOR_KEY)
    except Exception as e:
        print(f"Decryption error: {e}")
        return "[Error Decrypting]"
