function getRandomValue(arr) {
    const randomIndex = Math.floor(Math.random() * arr.length);
    return arr[randomIndex];
}


function doSomeHeavyTask() {
    const ms = getRandomValue([100, 150, 200, 300, 600, 500, 1000, 1400, 2500]);
    const shouldThrowError = getRandomValue([1,2]) === 2;
    if (shouldThrowError) {
        const randomError = getRandomValue([
            'DB Payment Failure',
            'Db server is down',
            'Access Denied',
            'Not Found Error'
        ])
        return new Promise((resolve, reject) => setTimeout(() => reject(new Error(randomError)), ms))
    }
    return new Promise((resolve, reject) => setTimeout(() => resolve(ms), ms))
}

module.exports = { doSomeHeavyTask }