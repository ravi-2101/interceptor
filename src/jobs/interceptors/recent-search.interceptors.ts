import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import {  tap } from 'rxjs';
import { Job, RecentSearchService } from '../services/recent-search.service';


@Injectable()
export class RecentSearchInterceptors implements NestInterceptor {
  
    constructor(private recentSearchService : RecentSearchService){}

    intercept(context: ExecutionContext, next: CallHandler) {

    const ctx = context.switchToHttp();
    const request = ctx.getRequest();
    const response = ctx.getResponse();
   
    const {query} = request;
    

    return next.handle().pipe(
      tap((list : Job[]) => {
        if(query){
            // this.recentSearchService.addRecentSearch(query,list)
        }
      }),
    );
  }
}
