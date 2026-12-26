export const MIXED_SAMPLE_LIST = [
  'L17110MH1973PLC019786',
  'L85110KA1981PLC013115',
  'U72900DL2019PTC345678',
  'U74999TG2022OPC162345',
  'U45200GJ2016NPL091234',
  'L22210MH1995GOI088901',
  'U72200HR2021FTC094512',
  'AAA-1234',
  'AAB-5678',
  'AAZ-9042',
].join('\n');

export const ERRORS_DEMO_LIST = [
  'X17110MH1973PLC019786',
  'U17A10MH2018PTC123456',
  'U72900ZZ2020PTC123456',
  'U62099KA2030PTC412345',
  'U72900DL1820PTC123456',
  'U72900MH2021XYZ654321',
  'U72900DL2019PTC34567',
  'AAA1234',
  'AA1-12A4',
  'U72900MH2020PTC12O456',
  'U72900DL2019PTC345678',
  'U72900DL2019PTC345678',
].join('\n');

export const LARGE_BATCH_SAMPLE = (() => {
  const states = ['MH', 'DL', 'KA', 'TN', 'GJ', 'HR', 'UP', 'WB', 'TG', 'TS', 'RJ', 'KL'];
  const types = ['PTC', 'PLC', 'OPC', 'NPL', 'FTC', 'GOI', 'SGC'];
  const items: string[] = [];

  for (let i = 0; i < 120; i += 1) {
    if (i % 5 === 0) {
      const a = String.fromCharCode(65 + (i % 26));
      const b = String.fromCharCode(65 + ((i * 3) % 26));
      const c = String.fromCharCode(65 + ((i * 7) % 26));
      const num = String(1000 + ((i * 37) % 8999)).padStart(4, '0');
      items.push(i % 25 === 0 ? `${a}${b}${c}${num}` : `${a}${b}${c}-${num}`);
    } else {
      const list = i % 4 === 0 ? 'L' : 'U';
      const ind = String(10000 + ((i * 733) % 89999)).padStart(5, '0');
      const state = i % 17 === 0 ? 'ZZ' : states[i % states.length];
      const year = i % 23 === 0 ? '2029' : String(1960 + (i % 66));
      const type = i % 29 === 0 ? 'XYZ' : types[i % types.length];
      const reg = String(10000 + ((i * 1973) % 989999)).padStart(6, '0');
      items.push(`${list}${ind}${state}${year}${type}${reg}`);
    }
  }

  return items.join('\n');
})();
