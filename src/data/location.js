const maps = 'https://www.google.com/maps';
const destination = encodeURIComponent('26.7957219,80.908829');

export const hotelListing = maps + '/place/URBAN+HEIGHTS+HOTEL/@26.7954893,80.9075593,17.97z/data=!4m20!1m10!3m9!1s0x399bfd08b9827bf5:0x86296bdbe6ac2b5f!2sURBAN+HEIGHTS+HOTEL!5m2!4m1!1i2!8m2!3d26.7957219!4d80.908829!16s%2Fg%2F11p39b4kc8!3m8!1s0x399bfd08b9827bf5:0x86296bdbe6ac2b5f!5m2!4m1!1i2!8m2!3d26.7957219!4d80.908829!16s%2Fg%2F11p39b4kc8';
export const hotelDirections = maps + '/dir/?api=1&destination=' + destination;
// Use the hotel feature ID from its Maps listing for the embedded place card.
export const hotelEmbed = maps + '/embed?pb='
    + '!1m18!1m12!1m3!1d1518.0!2d80.908829!3d26.7957219'
    + '!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1'
    + '!3m3!1m2!1s0x399bfd08b9827bf5%3A0x86296bdbe6ac2b5f!2sURBAN%20HEIGHTS%20HOTEL'
    + '!5e0!3m2!1sen!2sin!4v1760000000000!5m2!1sen!2sin';
