import sys
import os
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from crypto import encrypt, decrypt, xor_cipher

def test_xor_logic():
    key = "secret"
    text = "Hello World"
    encrypted = xor_cipher(text, key)
    decrypted = xor_cipher(encrypted, key)
    assert text == decrypted
    print("XOR Logic: PASS")

def test_encrypt_decrypt_functions():
    original = "5000000"
    encrypted_hex = encrypt(original)
    decrypted = decrypt(encrypted_hex)
    
    print(f"Original: {original}")
    print(f"Encrypted (Hex): {encrypted_hex}")
    print(f"Decrypted: {decrypted}")
    
    assert original == decrypted
    assert original != encrypted_hex
    print("Encrypt/Decrypt Functions: PASS")

if __name__ == "__main__":
    test_xor_logic()
    test_encrypt_decrypt_functions()
