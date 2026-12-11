import { MovieSearchForm } from "../movieSearch/page";

export default function MoviesLayout({ children }) {
  return (
    <div>
      <MovieSearchForm />
      {children}
    </div>
  );
}
