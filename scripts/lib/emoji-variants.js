function assetExt(file) {
  return file.split('.').pop().toLowerCase();
}

function emojiVariants(item) {
  const label = item.file.startsWith('google/') ? 'Google' : 'Apple';
  return [{ label, file: item.file }, ...(item.variants || [])].map(({ label, file }) => ({
    label,
    file,
    ext: assetExt(file),
  }));
}

function variantFormat({ label, ext }) {
  return `${label} ${ext.toUpperCase()}`;
}

module.exports = { assetExt, emojiVariants, variantFormat };
