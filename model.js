module.exports = async bridge => {
  if(typeof bridge?.level!=='function') return 'Module unavailable';
  const n=await bridge.level();
  return Number.isFinite(n)&&n>=0&&n<=1 ? Math.round(n*100)+'%' : 'Unknown';
};
