const a = [
    83, 28, 42, 71, 66, 15, 53, 5, 37, 48,
    64, 9, 20, 97, 10, 86, 18, 74, 31, 46,
    30, 33, 16, 44, 2, 79, 38, 67, 98, 41,
    45, 56, 40, 4, 54, 29, 85, 26, 65, 35,
    0, 68, 93, 36, 87, 13, 75, 39, 25, 59,
    60, 12, 94, 6, 55, 80, 3, 1, 63, 92,
    52, 7, 32, 14, 90, 70, 43, 78, 17, 23,
    82, 84, 88, 50, 8, 91, 22, 27, 19, 21,
    95, 96, 72, 51, 99, 61, 11, 24, 47, 34,
    49, 76, 81, 89, 58, 73, 57, 77, 62, 69
];

var arr = a;
var speed = 200;
function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

document.addEventListener('DOMContentLoaded', function () {
    async function swap(arr, i, j) {
        renderChart(arr, i, j);
        let temp = arr[i];
        arr[i] = arr[j];
        arr[j] = temp;
        await sleep(speed); // actually wait here
        renderChart(arr, j, i);
        await sleep(speed);
    }

    async function partition(arr, low, high) {
        let pivot = arr[high];
        let i = low - 1;

        for (let j = low; j <= high - 1; j++) {
            if (arr[j] < pivot) {
                i++;
                await swap(arr, i, j);
            }
        }
        await swap(arr, i + 1, high);
        return i + 1;
    }

    async function quickSort(arr, low, high) {
        if (low < high) {
            let pi = await partition(arr, low, high);
            await quickSort(arr, low, pi - 1);
            await quickSort(arr, pi + 1, high);
        }
    }

    function renderChart(arr, i, j) {
        const bars = document.getElementById('bars');
        bars.innerHTML = "";
        // arr.forEach(item => {
        //     const bar = document.createElement('div');
        //     bar.className = "bar";
        //     bar.setAttribute("value", `${item}`);
        //     bar.style = `--value: ${item}; --width: ${720 / arr.length - 1 * arr.length}`;
        //     bars.appendChild(bar);
        // });
        for (let index = 0; index < arr.length; index++) {
            const item = arr[index];
            const bar = document.createElement('div');
            bar.className = "bar";
            bar.setAttribute("value", `${item}`);
            if (index == i) {
                bar.style = `--value: ${item}; --width: ${720 / arr.length - 1 * arr.length}; background-color: green;`;
            }
            else if (index == j) {
                bar.style = `--value: ${item}; --width: ${720 / arr.length - 1 * arr.length}; background-color: red;`;
            }
            else {
                bar.style = `--value: ${item}; --width: ${720 / arr.length - 1 * arr.length}; background-color: pink;`;
            }
            bars.appendChild(bar);
        }
    }

    function main() {
        const input = document.getElementById('speed');
        const setbtn = document.getElementById('set');
        setbtn.addEventListener('click', function() {
            const inputspeed = input.value.trim();
            if (inputspeed) {
                speed = inputspeed;
            }
        });
        const resetbtn = document.getElementById('reset');
        resetbtn.addEventListener('click', function(){
            location.reload(true);  
        });
        quickSort(arr, 0, arr.length - 1);
    }

    main();
});



