const c = context?.res?.check_row || {};
if (!c?.go || context?.res?.backup?.ok !== true || !c?.new_description) return { skipped: true };
try {
  await updateCollection({ inputData: { collection_id: c.collection_id, description: c.new_description } });
  console.log(`### ${c.slug}: collection description updated`);
  return { ok: true };
} catch (err) {
  const error = String(err?.message || JSON.stringify(err) || 'failed').slice(0, 300);
  console.log(`### ${c.slug}: collection description FAILED ${error}`);
  return { ok: false, error };
}
