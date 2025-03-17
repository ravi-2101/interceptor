import { CallHandler, ExecutionContext, Injectable, NestInterceptor } from "@nestjs/common";
import { Observable, tap } from "rxjs";

@Injectable()
export class LoggerInterceptors implements NestInterceptor{
    intercept(context: ExecutionContext, next: CallHandler) {
        const ctx = context.switchToHttp();
        const request = ctx.getRequest();
        const response = ctx.getResponse();

        const startTime = Date.now();


        return next.handle().pipe(tap(()=> {
            const endtime = Date.now();
            const resTime = endtime-startTime;

            console.log(`${request.method}  ${request.path} ${response.statusCode}  ${resTime}ms`);
            
        }))
    }
}