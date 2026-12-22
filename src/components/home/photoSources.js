import room from '../../public/web/delux.jpg';
import suite from '../../public/web/exicutive.jpg';
import entrance from '../../public/images/hotelfront.png';
import bedroom from '../../public/web/bedroom.jpg';
import lobby from '../../public/web/reception.jpg';
import smallRoom from '../../public/web/delux-small.jpg';
import smallSuite from '../../public/web/exicutive-small.jpg';
import smallEntrance from '../../public/web/hotelfront-small.jpg';
import smallBedroom from '../../public/web/bedroom-small.jpg';
import smallLobby from '../../public/web/reception-small.jpg';

export { room, suite, entrance, bedroom, lobby };
const compact = {
    [room]: smallRoom,
    [suite]: smallSuite,
    [entrance]: smallEntrance,
    [bedroom]: smallBedroom,
    [lobby]: smallLobby,
};

export function mobilePhoto(src) {
    return compact[src];
}
