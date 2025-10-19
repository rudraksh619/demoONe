import  { Router } from "express"
import { handleSearch } from "../controller/searchcontoller.js";

 const SearchRouter = Router();

SearchRouter.post("/friend", handleSearch)

export default SearchRouter