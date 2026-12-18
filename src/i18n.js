export const weekdays = ['ວັນຈັນ','ວັນອັງຄານ','ວັນພຸດ','ວັນພະຫັດ','ວັນສຸກ','ວັນເສົາ','ວັນອາທິດ'];
export const names = {
 'barbell-hip-thrust':'ຍົກສະໂພກດ້ວຍບາເບວ',
 'dumbbell-romanian-deadlift':'ເດດລິຟແບບໂຣມານຽນດ້ວຍດຳເບວ',
 'bulgarian-split-squat':'ສະຄວອດຂາດຽວພາດຕີນຫຼັງເທິງມ້ານັ່ງ',
 'seated-leg-curl':'ນັ່ງງໍຂາດ້ວຍເຄື່ອງ',
 'seated-hip-abduction':'ນັ່ງກາງຂາດ້ວຍເຄື່ອງ',
 'seated-cable-row':'ນັ່ງດຶງສາຍເຄເບິນເຂົ້າຫາລຳຕົວ',
 'lat-pulldown':'ດຶງບາລົງຫາໜ້າເອິກ',
 'machine-chest-press':'ດັນເຄື່ອງບໍລິຫານໜ້າເອິກ',
 'cable-face-pull':'ດຶງເຊືອກເຂົ້າຫາໃບໜ້າ',
 'dead-bug':'ນອນຫງາຍຢຽດແຂນແລະຂາສະຫຼັບຂ້າງ',
 'forearm-plank':'ແພລງດ້ວຍສອກ',
 'smith-machine-squat':'ສະຄວອດດ້ວຍເຄື່ອງສະມິດ',
 'leg-press':'ດັນແຜ່ນດ້ວຍຂາ',
 'leg-extension':'ນັ່ງຢຽດຂາດ້ວຍເຄື່ອງ',
 'cable-glute-kickback':'ເຕະຂາໄປຫຼັງດ້ວຍສາຍເຄເບິນ',
 'standing-calf-raise':'ຢືນຍົກສົ້ນຕີນ',
 'dumbbell-lateral-raise':'ຍົກດຳເບວອອກຂ້າງລຳຕົວ',
 'cable-pallof-press':'ດັນສາຍເຄເບິນໄປໜ້າຕ້ານການບິດຕົວ',
 'reverse-crunch':'ນອນຫງາຍມ້ວນສະໂພກຂຶ້ນ',
 'treadmill-walking':'ຍ່າງເທິງລູ່',
 'incline-treadmill-walking':'ຍ່າງເທິງລູ່ຊັນ',
 'bodyweight-squat':'ສະຄວອດດ້ວຍນ້ຳໜັກຕົວ',
 'glute-bridge':'ນອນຫງາຍຍົກສະໂພກ',
 'shoulder-circles':'ໝູນບ່າເປັນວົງ',
 'hip-flexor-stretch':'ຍືດກ້າມຊີ້ນສະໂພກດ້ານໜ້າ',
 'hamstring-stretch':'ຍືດກ້າມຊີ້ນຕົ້ນຂາດ້ານຫຼັງ',
 'glute-stretch':'ຍືດກ້າມຊີ້ນກົ້ນ'
};
const units = {
 'Bodyweight':'ນ້ຳໜັກຕົວ','empty bar':'ບາເປົ່າ','Minimum resistance':'ແຮງຕ້ານຕ່ຳສຸດ',
 'Unloaded machine':'ບໍ່ເພີ່ມນ້ຳໜັກ',leg:'ຂາ',hand:'ມື',side:'ຂ້າງ',min:'ນາທີ',sec:'ວິນາທີ',kg:'ກິໂລ',reps:'ຄັ້ງ'
};
export const laoUnits = value => value.replace(/[A-Za-z]+(?: [a-z]+)?/g,word=>units[word]??word);

export function formatAmount(sets, reps, lao) {
  const [amount, limb] = reps.split(' / ');
  const [range, unit = 'reps'] = amount.split(' ');
  const english = {reps:'repetitions', sec:'seconds', min:range==='1'?'minute':'minutes'};
  const quantity = range+' '+(lao ? units[unit] : english[unit]);
  const per = limb ? (lao ? ' ຕໍ່'+units[limb] : ' per '+limb) : '';
  if (!sets) return quantity+per;
  return lao
    ? sets+' ເຊັດ ເຊັດລະ '+quantity+per
    : sets+' sets of '+quantity+per;
}
