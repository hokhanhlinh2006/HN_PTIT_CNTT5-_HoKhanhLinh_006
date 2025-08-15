"use strict";
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
var readlineSync = require("readline-sync");
var Audience = /** @class */ (function () {
    function Audience(id, name, email, phone) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.phone = phone;
    }
    Audience.prototype.getDetails = function () {
        return "ID: ".concat(this.id, ", Name: ").concat(this.name, ", Email: ").concat(this.email, ", Phone: ").concat(this.phone);
    };
    return Audience;
}());
var Movie = /** @class */ (function () {
    function Movie(id, title, genre, ticketPrice, isShowing) {
        if (isShowing === void 0) { isShowing = true; }
        this.id = id;
        this.title = title;
        this.genre = genre;
        this.ticketPrice = ticketPrice;
        this.isShowing = isShowing;
    }
    Movie.prototype.startShow = function () { this.isShowing = true; };
    Movie.prototype.stopShow = function () { this.isShowing = false; };
    return Movie;
}());
var ActionMovie = /** @class */ (function (_super) {
    __extends(ActionMovie, _super);
    function ActionMovie(id, title, ticketPrice) {
        return _super.call(this, id, title, "Hanh dong", ticketPrice) || this;
    }
    ActionMovie.prototype.calculateTicketCost = function (quantity) {
        return this.ticketPrice * quantity;
    };
    ActionMovie.prototype.getSpecialOffers = function () {
        return ["Mien phi bap rag", "Tang poster"];
    };
    ActionMovie.prototype.getMovieInfo = function () {
        return "Phim hanh dong gay can, ky xao hoanh trang";
    };
    return ActionMovie;
}(Movie));
var ComedyMovie = /** @class */ (function (_super) {
    __extends(ComedyMovie, _super);
    function ComedyMovie(id, title, ticketPrice) {
        return _super.call(this, id, title, "Phim hai", ticketPrice) || this;
    }
    ComedyMovie.prototype.calculateTicketCost = function (quantity) {
        var total = this.ticketPrice * quantity;
        if (quantity > 4)
            total *= 0.9;
        return total;
    };
    ComedyMovie.prototype.getSpecialOffers = function () {
        return [];
    };
    ComedyMovie.prototype.getMovieInfo = function () {
        return '';
    };
    return ComedyMovie;
}(Movie));
var AnimationMovie = /** @class */ (function (_super) {
    __extends(AnimationMovie, _super);
    function AnimationMovie(id, title, ticketPrice) {
        return _super.call(this, id, title, "Phim hoat hinh", ticketPrice) || this;
    }
    AnimationMovie.prototype.calculateTicketCost = function (quantity) {
        return this.ticketPrice * quantity;
    };
    AnimationMovie.prototype.getSpecialOffers = function () {
        return [];
    };
    AnimationMovie.prototype.getMovieInfo = function () {
        return "Phim hoat hinh";
    };
    return AnimationMovie;
}(Movie));
var TicketBooking = /** @class */ (function () {
    function TicketBooking(bookingId, audience, movie, quantity, totalPrice) {
        this.bookingId = bookingId;
        this.audience = audience;
        this.movie = movie;
        this.quantity = quantity;
        this.totalPrice = totalPrice;
    }
    TicketBooking.prototype.getDetails = function () {
        return "BookingID: ".concat(this.bookingId, ", Audience: ").concat(this.audience.name, ", Movie: ").concat(this.movie.title, ", Quantity: ").concat(this.quantity, ", Total: ").concat(this.totalPrice);
    };
    return TicketBooking;
}());
var Cinema = /** @class */ (function () {
    function Cinema() {
        this.movies = [];
        this.audiences = [];
        this.bookings = [];
        this.audienceIdCounter = 1;
        this.movieIdCounter = 1;
        this.bookingIdCounter = 1;
    }
    Cinema.prototype.addMovie = function (movie) {
        this.movies.push(movie);
    };
    Cinema.prototype.addAudience = function (name, email, phone) {
        var audience = new Audience(this.audienceIdCounter++, name, email, phone);
        this.audiences.push(audience);
        return audience;
    };
    Cinema.prototype.bookTickets = function (audienceId, movieId, quantity) {
        var audience = this.findAudienceById(audienceId);
        var movie = this.findMovieById(movieId);
        if (!audience || !movie || !movie.isShowing)
            return null;
        var totalPrice = movie.calculateTicketCost(quantity);
        var booking = new TicketBooking(this.bookingIdCounter++, audience, movie, quantity, totalPrice);
        this.bookings.push(booking);
        return booking;
    };
    Cinema.prototype.cancelMovie = function (movieId) {
        var movie = this.findMovieById(movieId);
        if (movie)
            movie.stopShow();
    };
    Cinema.prototype.listShowingMovies = function () {
        this.movies.filter(function (m) { return m.isShowing; }).forEach(function (m) {
            console.log("".concat(m.id, " - ").concat(m.title, " (").concat(m.genre, ") - ").concat(m.ticketPrice, "\u0111"));
        });
    };
    Cinema.prototype.listAudienceBookings = function (audienceId) {
        this.bookings.filter(function (b) { return b.audience.id === audienceId; })
            .forEach(function (b) { return console.log(b.getDetails()); });
    };
    Cinema.prototype.calculateTotalRevenue = function () {
        return this.bookings.reduce(function (sum, b) { return sum + b.totalPrice; }, 0);
    };
    Cinema.prototype.getMovieGenreCount = function () {
        var genreCount = this.movies.reduce(function (acc, m) {
            acc[m.genre] = (acc[m.genre] || 0) + 1;
            return acc;
        }, {});
        console.log(genreCount);
    };
    Cinema.prototype.getMovieSpecialOffers = function (movieId) {
        var movie = this.findMovieById(movieId);
        if (movie)
            console.log(movie.getSpecialOffers());
    };
    Cinema.prototype.findMovieById = function (id) {
        return this.movies.find(function (m) { return m.id === id; });
    };
    Cinema.prototype.findAudienceById = function (id) {
        return this.audiences.find(function (a) { return a.id === id; });
    };
    Cinema.prototype.findTicketBookingById = function (id) {
        return this.bookings.find(function (b) { return b.bookingId === id; });
    };
    return Cinema;
}());
var cinema = new Cinema();
while (true) {
    console.log("\n===== MENU =====");
    console.log("1. Them khan gia");
    console.log("2. Them phim");
    console.log("3. Dat ve");
    console.log("4. Phim ngung chieu");
    console.log("5. Danh sách phim đang chieu");
    console.log("6. Ve da dat cua khan gia");
    console.log("7. Tinh tong doanh thu");
    console.log("8. So luong tung the loai phim");
    console.log("9. Xem nhung uu dai phim");
    console.log("0. Thoat chuong trinh");
    var choice = readlineSync.questionInt("Nhap lua chon cua ban: ");
    switch (choice) {
        case 1:
            var name_1 = readlineSync.question("Ten: ");
            var email = readlineSync.question("Email: ");
            var phone = readlineSync.question("SĐT: ");
            cinema.addAudience(name_1, email, phone);
            console.log("Ten khan gia da dươc them.");
            break;
        case 2:
            console.log("1. ActionMovie, 2. ComedyMovie, 3. AnimationMovie");
            var type = readlineSync.questionInt("Chon loai phim: ");
            var title = readlineSync.question("Ten phim: ");
            var price = readlineSync.questionFloat("Gia ve phim: ");
            if (type === 1)
                cinema.addMovie(new ActionMovie(cinema["movieIdCounter"]++, title, price));
            else if (type === 2)
                cinema.addMovie(new ComedyMovie(cinema["movieIdCounter"]++, title, price));
            else if (type === 3)
                cinema.addMovie(new AnimationMovie(cinema["movieIdCounter"]++, title, price));
            console.log("Phim da duoc them.");
            break;
        case 3:
            var aid = readlineSync.questionInt("ID khan gia: ");
            var mid = readlineSync.questionInt("ID phim: ");
            var qty = readlineSync.questionInt("So ve: ");
            var booking = cinema.bookTickets(aid, mid, qty);
            console.log(booking ? "Dat ve thanh cong!" : "Loi.");
            break;
        case 4:
            var midStop = readlineSync.questionInt("ID phim: ");
            cinema.cancelMovie(midStop);
            console.log("Da ngung chieu phim.");
            break;
        case 5:
            cinema.listShowingMovies();
            break;
        case 6:
            var aidView = readlineSync.questionInt("ID khan gia: ");
            cinema.listAudienceBookings(aidView);
            break;
        case 7:
            break;
        case 8:
            break;
        case 9:
            break;
        case 0:
            console.log("Thoát chương trình.");
    }
}
