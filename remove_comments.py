import os
import re

TARGET_DIR = r"d:\ecommerce\src"
EXTENSIONS = {'.js', '.jsx', '.css'}

def remove_comments(text, file_ext):
    if file_ext == '.css':
        # CSS only has /* ... */
        pattern = r"/\*[\s\S]*?\*/"
        return re.sub(pattern, "", text)
    else:
        # JS/JSX
        # Regex to capture strings (double, single, backticks) OR comments
        # Group 1: Strings (keep)
        # Group 2: Comments (discard)
        pattern = r'("[^"\\]*(?:\\.[^"\\]*)*"|\'[^\'\\]*(?:\\.[^\'\\]*)*\'|`[^`\\]*(?:\\.[^`\\]*)*`)|(\/\*[\s\S]*?\*\/|//.*)'
        def replacer(match):
            if match.group(1):
                return match.group(1) # It's a string, keep it
            return "" # It's a comment, remove it
        
        return re.sub(pattern, replacer, text)

def process_files():
    count = 0
    for root, dirs, files in os.walk(TARGET_DIR):
        for file in files:
            ext = os.path.splitext(file)[1].lower()
            if ext in EXTENSIONS:
                file_path = os.path.join(root, file)
                try:
                    with open(file_path, 'r', encoding='utf-8') as f:
                        content = f.read()
                    
                    new_content = remove_comments(content, ext)
                    
                    # Only write if changed to avoid touching timestamps unnecessarily, 
                    # though user asked to strip comments, so even if 0 change we verify.
                    # But checking avoids IO.
                    if new_content != content:
                        with open(file_path, 'w', encoding='utf-8') as f:
                            f.write(new_content)
                        print(f"Cleaned: {file}")
                        count += 1
                except Exception as e:
                    print(f"Error processing {file}: {e}")
    print(f"Total files cleaned: {count}")

if __name__ == "__main__":
    process_files()
