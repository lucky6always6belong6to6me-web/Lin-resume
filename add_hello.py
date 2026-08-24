import re

with open('src/components/LetterMenu.tsx', 'r', encoding='utf-8') as f:
    content = f.read()

# Add import if missing
if "import TextPressure" not in content:
    content = content.replace("import StickerPeel from './anim/StickerPeel';", "import StickerPeel from './anim/StickerPeel';\nimport TextPressure from './TextPressure';")

# Add the HELLO block right after the first sticker peel check
hello_block = """
        {/* Hello Text in Top Right */}
        {!activeLetter && (
          <div className="absolute top-0 right-4 md:top-8 md:right-12 w-48 h-24 md:w-80 md:h-32 z-20 opacity-70 hover:opacity-100 transition-opacity duration-500 pointer-events-none">
            <TextPressure 
              text="HELLO" 
              flex={true} 
              stroke={false} 
              textColor="#475569" 
              minFontSize={36} 
            />
          </div>
        )}
"""

content = content.replace("{/* Second Sticker Peel next to G */}", hello_block + "\n        {/* Second Sticker Peel next to G */}")

with open('src/components/LetterMenu.tsx', 'w', encoding='utf-8') as f:
    f.write(content)
