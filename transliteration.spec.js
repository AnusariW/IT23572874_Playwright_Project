
const { test, expect } = require('@playwright/test');

test.describe('Singlish to Sinhala Transliteration Tests', () => {

  test('Pos_Fun_0004: Simple daily activity', async ({ page }) => {
    await page.goto('/');
    const inputArea = page.locator('#input-area'); // Update selector
    const outputArea = page.locator('#output-area'); // Update selector
    
    await inputArea.fill('api dhenna kema kanna yamu.');
    // Assuming real-time conversion, we might need a small wait or check for value
    await expect(outputArea).toHaveValue('අපි දෙන්නා කෑම කන්න යමු.');
  });

  test('Pos_Fun_0005: Compound sentence with conjunction', async ({ page }) => {
    await page.goto('/');
    const inputArea = page.locator('#input-area'); // Update selector
    const outputArea = page.locator('#output-area'); // Update selector
    
    await inputArea.fill('mama adha vadata yannee naee mokadha mata saneepa naee.');
    // Assuming real-time conversion, we might need a small wait or check for value
    await expect(outputArea).toHaveValue('මම අද වැඩට යන්නේ නෑ මොකද මට සනීප නෑ.');
  });

  test('Pos_Fun_0006: Complex sentence (cause/effect)', async ({ page }) => {
    await page.goto('/');
    const inputArea = page.locator('#input-area'); // Update selector
    const outputArea = page.locator('#output-area'); // Update selector
    
    await inputArea.fill('vassa nisa api gedara hitiya.');
    // Assuming real-time conversion, we might need a small wait or check for value
    await expect(outputArea).toHaveValue('වැස්ස නිසා අපි ගෙදර හිටියා.');
  });

  test('Pos_Fun_0007: Interrogative form', async ({ page }) => {
    await page.goto('/');
    const inputArea = page.locator('#input-area'); // Update selector
    const outputArea = page.locator('#output-area'); // Update selector
    
    await inputArea.fill('oyage nama mokakdha?');
    // Assuming real-time conversion, we might need a small wait or check for value
    await expect(outputArea).toHaveValue('ඔයාගේ නම මොකක්ද?');
  });

  test('Pos_Fun_0008: Imperative form', async ({ page }) => {
    await page.goto('/');
    const inputArea = page.locator('#input-area'); // Update selector
    const outputArea = page.locator('#output-area'); // Update selector
    
    await inputArea.fill('ikmanata mehe enna.');
    // Assuming real-time conversion, we might need a small wait or check for value
    await expect(outputArea).toHaveValue('ඉක්මනට මෙහේ එන්න.');
  });

  test('Pos_Fun_0009: Past tense usage', async ({ page }) => {
    await page.goto('/');
    const inputArea = page.locator('#input-area'); // Update selector
    const outputArea = page.locator('#output-area'); // Update selector
    
    await inputArea.fill('api iye film ekak baluvvaa.');
    // Assuming real-time conversion, we might need a small wait or check for value
    await expect(outputArea).toHaveValue('අපි ඊයේ film එකක් බැලුවා.');
  });

  test('Pos_Fun_0010: Future tense usage', async ({ page }) => {
    await page.goto('/');
    const inputArea = page.locator('#input-area'); // Update selector
    const outputArea = page.locator('#output-area'); // Update selector
    
    await inputArea.fill('heta vassaoth api yanne naee.');
    // Assuming real-time conversion, we might need a small wait or check for value
    await expect(outputArea).toHaveValue('හෙට වැස්සොත් අපි යන්නේ නෑ.');
  });

  test('Pos_Fun_0011: Negation form', async ({ page }) => {
    await page.goto('/');
    const inputArea = page.locator('#input-area'); // Update selector
    const outputArea = page.locator('#output-area'); // Update selector
    
    await inputArea.fill('eka karanna epaa.');
    // Assuming real-time conversion, we might need a small wait or check for value
    await expect(outputArea).toHaveValue('ඒක කරන්න එපා.');
  });

  test('Pos_Fun_0012: Pronoun variation (Plural)', async ({ page }) => {
    await page.goto('/');
    const inputArea = page.locator('#input-area'); // Update selector
    const outputArea = page.locator('#output-area'); // Update selector
    
    await inputArea.fill('eyalaa adha enna hithan inne.');
    // Assuming real-time conversion, we might need a small wait or check for value
    await expect(outputArea).toHaveValue('එයාලා අද එන්න හිතන් ඉන්නේ.');
  });

  test('Pos_Fun_0013: Plural vs Singular nouns', async ({ page }) => {
    await page.goto('/');
    const inputArea = page.locator('#input-area'); // Update selector
    const outputArea = page.locator('#output-area'); // Update selector
    
    await inputArea.fill('me poth okkoma ayin karanna.');
    // Assuming real-time conversion, we might need a small wait or check for value
    await expect(outputArea).toHaveValue('මේ පොත් ඔක්කොම අයින් කරන්න.');
  });

  test('Pos_Fun_0014: Names and Places', async ({ page }) => {
    await page.goto('/');
    const inputArea = page.locator('#input-area'); // Update selector
    const outputArea = page.locator('#output-area'); // Update selector
    
    await inputArea.fill('Kuluni Kandy vala innava.');
    // Assuming real-time conversion, we might need a small wait or check for value
    await expect(outputArea).toHaveValue('කුලුනි Kandy වල ඉන්නවා.');
  });

  test('Pos_Fun_0015: Common English nouns', async ({ page }) => {
    await page.goto('/');
    const inputArea = page.locator('#input-area'); // Update selector
    const outputArea = page.locator('#output-area'); // Update selector
    
    await inputArea.fill('Room eke light eka off karanna.');
    // Assuming real-time conversion, we might need a small wait or check for value
    await expect(outputArea).toHaveValue('Room එකේ light එක off කරන්න.');
  });

  test('Pos_Fun_0016: Technical terms', async ({ page }) => {
    await page.goto('/');
    const inputArea = page.locator('#input-area'); // Update selector
    const outputArea = page.locator('#output-area'); // Update selector
    
    await inputArea.fill('computer eke hardware prashnayak thiyenava.');
    // Assuming real-time conversion, we might need a small wait or check for value
    await expect(outputArea).toHaveValue('computer එකේ hardware ප්‍රශ්නයක් තියෙනවා.');
  });

  test('Pos_Fun_0017: Numbers and Digits', async ({ page }) => {
    await page.goto('/');
    const inputArea = page.locator('#input-area'); // Update selector
    const outputArea = page.locator('#output-area'); // Update selector
    
    await inputArea.fill('mata 5000 k dhenna.');
    // Assuming real-time conversion, we might need a small wait or check for value
    await expect(outputArea).toHaveValue('මට 5000 ක් දෙන්න.');
  });

  test('Pos_Fun_0018: Currency formatting', async ({ page }) => {
    await page.goto('/');
    const inputArea = page.locator('#input-area'); // Update selector
    const outputArea = page.locator('#output-area'); // Update selector
    
    await inputArea.fill('Rs. 1500 k vage vevi.');
    // Assuming real-time conversion, we might need a small wait or check for value
    await expect(outputArea).toHaveValue('Rs. 1500 ක් වගේ වේවි.');
  });

  test('Pos_Fun_0019: Time notation', async ({ page }) => {
    await page.goto('/');
    const inputArea = page.locator('#input-area'); // Update selector
    const outputArea = page.locator('#output-area'); // Update selector
    
    await inputArea.fill('den 8.45 PM vuna.');
    // Assuming real-time conversion, we might need a small wait or check for value
    await expect(outputArea).toHaveValue('දැන් 8.45 PM වුණා.');
  });

  test('Pos_Fun_0020: Date formats', async ({ page }) => {
    await page.goto('/');
    const inputArea = page.locator('#input-area'); // Update selector
    const outputArea = page.locator('#output-area'); // Update selector
    
    await inputArea.fill('2026-03-15 venadha enava.');
    // Assuming real-time conversion, we might need a small wait or check for value
    await expect(outputArea).toHaveValue('2026-03-15 වෙනිදා එනවා.');
  });

  test('Pos_Fun_0021: Abbreviations/Acronyms', async ({ page }) => {
    await page.goto('/');
    const inputArea = page.locator('#input-area'); // Update selector
    const outputArea = page.locator('#output-area'); // Update selector
    
    await inputArea.fill('ASAP meka karala dhenna.');
    // Assuming real-time conversion, we might need a small wait or check for value
    await expect(outputArea).toHaveValue('ASAP මේක කරලා දෙන්න.');
  });

  test('Pos_Fun_0022: Punctuation Marks', async ({ page }) => {
    await page.goto('/');
    const inputArea = page.locator('#input-area'); // Update selector
    const outputArea = page.locator('#output-area'); // Update selector
    
    await inputArea.fill('Mama kivva: "Meka balanna!"');
    // Assuming real-time conversion, we might need a small wait or check for value
    await expect(outputArea).toHaveValue('මම කිව්වා: "මේක බලන්න!"');
  });

  test('Pos_Fun_0023: Slang and Informal language', async ({ page }) => {
    await page.goto('/');
    const inputArea = page.locator('#input-area'); // Update selector
    const outputArea = page.locator('#output-area'); // Update selector
    
    await inputArea.fill('maru machan, eka niyamayi.');
    // Assuming real-time conversion, we might need a small wait or check for value
    await expect(outputArea).toHaveValue('මරු මචන්, ඒක නියමයි.');
  });

  test('Pos_Fun_0024: Adjective usage', async ({ page }) => {
    await page.goto('/');
    const inputArea = page.locator('#input-area'); // Update selector
    const outputArea = page.locator('#output-area'); // Update selector
    
    await inputArea.fill('lassana nil paata malak.');
    // Assuming real-time conversion, we might need a small wait or check for value
    await expect(outputArea).toHaveValue('ලස්සන නිල් පාට මලක්.');
  });

  test('Pos_Fun_0025: Adverb usage', async ({ page }) => {
    await page.goto('/');
    const inputArea = page.locator('#input-area'); // Update selector
    const outputArea = page.locator('#output-area'); // Update selector
    
    await inputArea.fill('ikmanin gihilla enna.');
    // Assuming real-time conversion, we might need a small wait or check for value
    await expect(outputArea).toHaveValue('ඉක්මනින් ගිහිල්ලා එන්න.');
  });

  test('Pos_Fun_0026: Formatting (Paragraphs)', async ({ page }) => {
    await page.goto('/');
    const inputArea = page.locator('#input-area'); // Update selector
    const outputArea = page.locator('#output-area'); // Update selector
    
    await inputArea.fill('Meka palaveni pela.\nMeka dhuveni pela.\nMeka thunveni pela.');
    // Assuming real-time conversion, we might need a small wait or check for value
    await expect(outputArea).toHaveValue('මේක පළවෙනි පේළිය.\nමේක දෙවෙනි පේළිය.\nමේක තුන්වෙනි පේළිය.');
  });

  test('Pos_Fun_0027: Formatting (Spaces)', async ({ page }) => {
    await page.goto('/');
    const inputArea = page.locator('#input-area'); // Update selector
    const outputArea = page.locator('#output-area'); // Update selector
    
    await inputArea.fill('mama   gedhara   yanava.');
    // Assuming real-time conversion, we might need a small wait or check for value
    await expect(outputArea).toHaveValue('මම   ගෙදර   යනවා.');
  });

  test('Pos_Fun_0028: Mixed Singlish + English', async ({ page }) => {
    await page.goto('/');
    const inputArea = page.locator('#input-area'); // Update selector
    const outputArea = page.locator('#output-area'); // Update selector
    
    await inputArea.fill('mama office yanakota rain ekak ava.');
    // Assuming real-time conversion, we might need a small wait or check for value
    await expect(outputArea).toHaveValue('මම office යනකොට rain එකක් ආවා.');
  });

  test('Pos_Fun_0029: Typographical error handling (Minor)', async ({ page }) => {
    await page.goto('/');
    const inputArea = page.locator('#input-area'); // Update selector
    const outputArea = page.locator('#output-area'); // Update selector
    
    await inputArea.fill('mam gedra ynva.');
    // Assuming real-time conversion, we might need a small wait or check for value
    await expect(outputArea).toHaveValue('මම ගෙදර යනවා.');
  });

  test('Neg_Fun_0001: Unsupported symbols', async ({ page }) => {
    await page.goto('/');
    const inputArea = page.locator('#input-area'); // Update selector
    const outputArea = page.locator('#output-area'); // Update selector
    
    await inputArea.fill('mama @#$ yanava.');
    // Assuming real-time conversion, we might need a small wait or check for value
    await expect(outputArea).toHaveValue('මම @#$ යනවා.');
  });

  test('Neg_Fun_0002: Performance (Continuous string)', async ({ page }) => {
    await page.goto('/');
    const inputArea = page.locator('#input-area'); // Update selector
    const outputArea = page.locator('#output-area'); // Update selector
    
    await inputArea.fill('aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa….');
    // Assuming real-time conversion, we might need a small wait or check for value
    await expect(outputArea).toHaveValue('Transliterated continuous string.');
  });

  test('Neg_Fun_0003: Scientific notation conflict', async ({ page }) => {
    await page.goto('/');
    const inputArea = page.locator('#input-area'); // Update selector
    const outputArea = page.locator('#output-area'); // Update selector
    
    await inputArea.fill('Value eka 6.022e23.');
    // Assuming real-time conversion, we might need a small wait or check for value
    await expect(outputArea).toHaveValue('Value එක 6.022e23.');
  });

  test('Neg_Fun_0004: HTML tags handling', async ({ page }) => {
    await page.goto('/');
    const inputArea = page.locator('#input-area'); // Update selector
    const outputArea = page.locator('#output-area'); // Update selector
    
    await inputArea.fill('<b>bold</b> kathaava?');
    // Assuming real-time conversion, we might need a small wait or check for value
    await expect(outputArea).toHaveValue('<b>bold</b> කතාව?');
  });

  test('Neg_Fun_0005: Nonsensical combos', async ({ page }) => {
    await page.goto('/');
    const inputArea = page.locator('#input-area'); // Update selector
    const outputArea = page.locator('#output-area'); // Update selector
    
    await inputArea.fill('zxzxzx thamaa.');
    // Assuming real-time conversion, we might need a small wait or check for value
    await expect(outputArea).toHaveValue('zxzxzx තමා.');
  });

  test('Neg_Fun_0006: High-speed typing (Dropped chars)', async ({ page }) => {
    await page.goto('/');
    const inputArea = page.locator('#input-area'); // Update selector
    const outputArea = page.locator('#output-area'); // Update selector
    
    await inputArea.fill('mamagedharayanavaa');
    // Assuming real-time conversion, we might need a small wait or check for value
    await expect(outputArea).toHaveValue('මමගෙදරයනවා');
  });

  test('Neg_Fun_0007: Cyrillic script input', async ({ page }) => {
    await page.goto('/');
    const inputArea = page.locator('#input-area'); // Update selector
    const outputArea = page.locator('#output-area'); // Update selector
    
    await inputArea.fill('Privyet mama enava.');
    // Assuming real-time conversion, we might need a small wait or check for value
    await expect(outputArea).toHaveValue('Privyet මම එනවා.');
  });

  test('Neg_Fun_0008: Math symbols (∑)', async ({ page }) => {
    await page.goto('/');
    const inputArea = page.locator('#input-area'); // Update selector
    const outputArea = page.locator('#output-area'); // Update selector
    
    await inputArea.fill('Summation ∑?');
    // Assuming real-time conversion, we might need a small wait or check for value
    await expect(outputArea).toHaveValue('Summation ∑?');
  });

  test('Neg_Fun_0009: Collapsing spaces', async ({ page }) => {
    await page.goto('/');
    const inputArea = page.locator('#input-area'); // Update selector
    const outputArea = page.locator('#output-area'); // Update selector
    
    await inputArea.fill('mama                                                                                                    yanava.');
    // Assuming real-time conversion, we might need a small wait or check for value
    await expect(outputArea).toHaveValue('මම                                                                                                    යනවා.');
  });

  test('Neg_Fun_0010: Only whitespace input', async ({ page }) => {
    await page.goto('/');
    const inputArea = page.locator('#input-area'); // Update selector
    const outputArea = page.locator('#output-area'); // Update selector
    
    await inputArea.fill('   ');
    // Assuming real-time conversion, we might need a small wait or check for value
    await expect(outputArea).toHaveValue(' ');
  });
});