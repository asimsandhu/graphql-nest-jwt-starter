import { ExecutionContext, Injectable } from '@nestjs/common';
import { GqlExecutionContext } from '@nestjs/graphql';
import { ThrottlerGuard } from '@nestjs/throttler';

@Injectable()
export class ThrottleGraphqlGuard extends ThrottlerGuard {
  getRequestResponse(context: ExecutionContext) {
    const type = context.getType<string>();
    if (type === 'http') {
      // Handle REST requests
      const http = context.switchToHttp();
      const req = http.getRequest();
      const res = http.getResponse();
      return { req, res };
    }
    const gqlCtx = GqlExecutionContext.create(context);
    const ctx = gqlCtx.getContext();
    if (!ctx.req || !ctx.res) {
      throw new Error('Request or response object missing in GraphQL context');
    }
    return { req: ctx.req, res: ctx.res };
  }
}
