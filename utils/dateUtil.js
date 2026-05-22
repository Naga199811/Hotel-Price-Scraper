 function getDates() {

    const checkIn = new Date();

    checkIn.setDate(checkIn.getDate() + 30);

    const checkOut = new Date(checkIn);

    checkOut.setDate(checkOut.getDate() + 5);

    return {
        checkIn,
        checkOut
    };
}

module.exports = getDates;