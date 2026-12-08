function assetExt(file) {
  return file.split('.').pop().toLowerCase();
}

function emojiVariants(item) {
  return [{ label: 'Apple', file: item.file }, ...(item.variants || [])].map(({ label, file }) => ({
    label,
    file,
    ext: assetExt(file),
  }));
}

function variantFormat({ label, ext }) {
  return `${label} ${ext.toUpperCase()}`;
}

module.exports = { assetExt, emojiVariants, variantFormat };
