import 'dotenv/config';
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@prisma/client";

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

async function main() {
    // Ensure a creator user exists
    const userId = '24231174-9904-4e3c-a374-caca2bb4cc5c';

    const movies = [
        {
            title: 'Inception',
            overview: 'A thief who enters people\'s dreams to steal secrets is tasked with planting an idea instead.',
            releaseYear: 2010,
            genres: ['Action', 'Sci-Fi', 'Thriller'],
            runtime: 148,
            posterUrl: 'https://example.com/posters/inception.jpg',
            createdBy: userId,
        },
        {
            title: 'The Shawshank Redemption',
            overview: 'Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.',
            releaseYear: 1994,
            genres: ['Drama'],
            runtime: 142,
            posterUrl: 'https://example.com/posters/shawshank.jpg',
            createdBy: userId,
        },
        {
            title: 'The Godfather',
            overview: 'The aging patriarch of an organized crime dynasty transfers control of his clandestine empire to his reluctant son.',
            releaseYear: 1972,
            genres: ['Crime', 'Drama'],
            runtime: 175,
            posterUrl: 'https://example.com/posters/godfather.jpg',
            createdBy: userId,
        },
        {
            title: 'The Dark Knight',
            overview: 'When the menace known as the Joker emerges, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.',
            releaseYear: 2008,
            genres: ['Action', 'Crime', 'Drama'],
            runtime: 152,
            posterUrl: 'https://example.com/posters/darkknight.jpg',
            createdBy: userId,
        },
        {
            title: 'Pulp Fiction',
            overview: 'The lives of two mob hitmen, a boxer, a gangster\'s wife, and a pair of diner bandits intertwine in four tales of violence and redemption.',
            releaseYear: 1994,
            genres: ['Crime', 'Drama'],
            runtime: 154,
            posterUrl: 'https://example.com/posters/pulpfiction.jpg',
            createdBy: userId,
        },
        {
            title: 'Fight Club',
            overview: 'An insomniac office worker and a devil-may-care soapmaker form an underground fight club that evolves into something much, much more.',
            releaseYear: 1999,
            genres: ['Drama'],
            runtime: 139,
            posterUrl: 'https://example.com/posters/fightclub.jpg',
            createdBy: userId,
        },
        {
            title: 'Forrest Gump',
            overview: 'The presidencies of Kennedy and Johnson, the Vietnam War, and other history unfold through the perspective of an Alabama man with an IQ of 75.',
            releaseYear: 1994,
            genres: ['Drama', 'Romance'],
            runtime: 142,
            posterUrl: 'https://example.com/posters/forrestgump.jpg',
            createdBy: userId,
        },
        {
            title: 'The Matrix',
            overview: 'A computer hacker learns about the true nature of his reality and his role in the war against its controllers.',
            releaseYear: 1999,
            genres: ['Action', 'Sci-Fi'],
            runtime: 136,
            posterUrl: 'https://example.com/posters/matrix.jpg',
            createdBy: userId,
        },
        {
            title: 'Interstellar',
            overview: 'A team of explorers travel through a wormhole in space in an attempt to ensure humanity\'s survival.',
            releaseYear: 2014,
            genres: ['Adventure', 'Drama', 'Sci-Fi'],
            runtime: 169,
            posterUrl: 'https://example.com/posters/interstellar.jpg',
            createdBy: userId,
        },
        {
            title: 'The Lord of the Rings: The Fellowship of the Ring',
            overview: 'A meek Hobbit and eight companions set out on a journey to destroy the One Ring and save Middle-earth from the Dark Lord Sauron.',
            releaseYear: 2001,
            genres: ['Adventure', 'Drama', 'Fantasy'],
            runtime: 178,
            posterUrl: 'https://example.com/posters/lotr_fellowship.jpg',
            createdBy: userId,
        }
    ];

    for (const movie of movies) {
        await prisma.movie.create({
            data: movie
        });
        console.log("Created movie: ", movie.title);
    }
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });