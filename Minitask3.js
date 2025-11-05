let kembalian = 44000;
let arr = [50000, 10000, 5000, 2000, 1000];
let lembar = 0;
let totalSementara = 0;
totalSementara = kembalian;

for (let a = 0; a <= arr.length; a++) {
  while (totalSementara >= arr[a]) {
    totalSementara = totalSementara - arr[a];
    lembar++;
  }

  if (totalSementara < arr[a]) {
    console.log(
      "Kembalian nominal " + arr[a] + " adalah " + lembar + " lembar"
    );

    lembar = 0;
  }
}
