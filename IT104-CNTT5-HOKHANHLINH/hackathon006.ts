import * as readlineSync from "readline-sync";
class Audience {
    constructor(
        public id: number,
        public name: string,
        public email: string,
        public phone: string
    ) {}
    getDetails(): string {
        return `ID: ${this.id}, Name: ${this.name}, Email: ${this.email}, Phone: ${this.phone}`;
    }
}
abstract class Movie {
    constructor(
        public id: number,
        public title: string,
        public genre: string,
        public ticketPrice: number,
        public isShowing: boolean = true
    ) {}

    startShow() { this.isShowing = true; }
    stopShow() { this.isShowing = false; }

    abstract calculateTicketCost(quantity: number): number;
    abstract getSpecialOffers(): string[];
    abstract getMovieInfo(): string;
}
class ActionMovie extends Movie {
    constructor(id: number, title: string, ticketPrice: number) {
        super(id, title, "Hanh dong", ticketPrice);
    }
    calculateTicketCost(quantity: number): number {
        return this.ticketPrice * quantity;
    }
    getSpecialOffers(): string[] {
        return ["Mien phi bap rag", "Tang poster"];
    }
    getMovieInfo(): string {
        return "Phim hanh dong gay can, ky xao hoanh trang";
    }
}

class ComedyMovie extends Movie {
    constructor(id: number, title: string, ticketPrice: number) {
        super(id, title, "Phim hai", ticketPrice);
    }
    calculateTicketCost(quantity: number): number {
        let total = this.ticketPrice * quantity;
        if (quantity > 4) total *= 0.9;
        return total;
    }
    getSpecialOffers(): string[] {
        return [];
    }
    getMovieInfo(): string {
        return '';
    }
}

class AnimationMovie extends Movie {
    constructor(id: number, title: string, ticketPrice: number) {
        super(id, title, "Phim hoat hinh", ticketPrice);
    }
    calculateTicketCost(quantity: number): number {
        return this.ticketPrice * quantity;
    }
    getSpecialOffers(): string[] {
        return [];
    }
    getMovieInfo(): string {
        return "Phim hoat hinh";
    }
}
class TicketBooking {
    constructor(
        public bookingId: number,
        public audience: Audience,
        public movie: Movie,
        public quantity: number,
        public totalPrice: number
    ) {}
    getDetails(): string {
        return `BookingID: ${this.bookingId}, Audience: ${this.audience.name}, Movie: ${this.movie.title}, Quantity: ${this.quantity}, Total: ${this.totalPrice}`;
    }
}
class Cinema {
    movies: Movie[] = [];
    audiences: Audience[] = [];
    bookings: TicketBooking[] = [];

    private audienceIdCounter = 1;
    private movieIdCounter = 1;
    private bookingIdCounter = 1;

    addMovie(movie: Movie) {
        this.movies.push(movie);
    }

    addAudience(name: string, email: string, phone: string): Audience {
        const audience = new Audience(this.audienceIdCounter++, name, email, phone);
        this.audiences.push(audience);
        return audience;
    }

    bookTickets(audienceId: number, movieId: number, quantity: number): TicketBooking | null {
        const audience = this.findAudienceById(audienceId);
        const movie = this.findMovieById(movieId);
        if (!audience || !movie || !movie.isShowing) return null;

        const totalPrice = movie.calculateTicketCost(quantity);
        const booking = new TicketBooking(this.bookingIdCounter++, audience, movie, quantity, totalPrice);
        this.bookings.push(booking);
        return booking;
    }

    cancelMovie(movieId: number) {
        const movie = this.findMovieById(movieId);
        if (movie) movie.stopShow();
    }

    listShowingMovies() {
        this.movies.filter(m => m.isShowing).forEach(m => {
            console.log(`${m.id} - ${m.title} (${m.genre}) - ${m.ticketPrice}đ`);
        });
    }

    listAudienceBookings(audienceId: number) {
        this.bookings.filter(b => b.audience.id === audienceId)
            .forEach(b => console.log(b.getDetails()));
    }

    calculateTotalRevenue(): number {
        return this.bookings.reduce((sum, b) => sum + b.totalPrice, 0);
    }

    getMovieGenreCount() {
        const genreCount = this.movies.reduce((acc: any, m) => {
            acc[m.genre] = (acc[m.genre] || 0) + 1;
            return acc;
        }, {});
        console.log(genreCount);
    }

    getMovieSpecialOffers(movieId: number) {
        const movie = this.findMovieById(movieId);
        if (movie) console.log(movie.getSpecialOffers());
    }

    findMovieById(id: number): Movie | undefined {
        return this.movies.find(m => m.id === id);
    }

    findAudienceById(id: number): Audience | undefined {
        return this.audiences.find(a => a.id === id);
    }

    findTicketBookingById(id: number): TicketBooking | undefined {
        return this.bookings.find(b => b.bookingId === id);
    }
}

const cinema = new Cinema();
while (true) {
    console.log("\n===== MENU =====");
    console.log("1. Them khan gia moi ");
    console.log("2. Them phim moi");
    console.log("3. Dat ve");
    console.log("4. Phim ngung chieu");
    console.log("5. Hien thi danh sách phim đang chieu");
    console.log("6. Hien thi cac ve dat cua mot khan gia");
    console.log("7. Tinh va hien thi tong doanh thu");
    console.log("8. Dem so luong tung the loai phim");
    console.log("9. Tim kiem va hien thi thong tin bang ma dinh danh");
    console.log("10.Hien thi uu dai cua mot phim")
    console.log("0. Thoat chuong trinh.Tam biet");

    const choice = readlineSync.questionInt("Nhap lua chon cua ban: ");
    switch (choice) {
        case 1:
            const name = readlineSync.question("Ten: ");
            const email = readlineSync.question("Email: ");
            const phone = readlineSync.question("SĐT: ");
            cinema.addAudience(name, email, phone);
            console.log("Ten khan gia da dươc them.");
            break;
        case 2:
            console.log("1. ActionMovie, 2. ComedyMovie, 3. AnimationMovie");
            const type = readlineSync.questionInt("Chon loai phim: ");
            const title = readlineSync.question("Ten phim: ");
            const price = readlineSync.questionFloat("Gia ve phim: ");
            if (type === 1) cinema.addMovie(new ActionMovie(cinema["movieIdCounter"]++, title, price));
            else if (type === 2) cinema.addMovie(new ComedyMovie(cinema["movieIdCounter"]++, title, price));
            else if (type === 3) cinema.addMovie(new AnimationMovie(cinema["movieIdCounter"]++, title, price));
            console.log("Phim da duoc them.");
            break;
        case 3:
            const aid = readlineSync.questionInt("ID khan gia: ");
            const mid = readlineSync.questionInt("ID phim: ");
            const qty = readlineSync.questionInt("So ve: ");
            const booking = cinema.bookTickets(aid, mid, qty);
            console.log(booking ? "Dat ve thanh cong!" : "Loi.");
            break;
        case 4:
            const midStop = readlineSync.questionInt("ID phim: ");
            cinema.cancelMovie(midStop);
            console.log("Da ngung chieu phim.");
            break;
        case 5:
            cinema.listShowingMovies();
            break;
        case 6:
            const aidView = readlineSync.questionInt("ID khan gia: ");
            cinema.listAudienceBookings(aidView);
            break;
        case 7:
            break;
        case 8:
            break;
        case 9:
            const id = parseInt(readlineSync.question('Nhap ID phim: '));
            break;
        case 10:
            break;
        case 0:
            console.log("Thoat chuong trinh.Tam biet");
    }
}
