import { Injectable, OnModuleInit } from '@nestjs/common';
import * as opentracing from 'opentracing';
import * as jaeger from 'jaeger-client';

@Injectable()
export class TracingService implements OnModuleInit {
  private tracer: opentracing.Tracer;

  onModuleInit() {
    const config = {
      serviceName: 'delivery-platform-backend',
      sampler: {
        type: 'const',
        param: 1,
      },
      reporter: {
        collectorEndpoint: process.env.JAEGER_ENDPOINT || 'http://localhost:14268/api/traces',
      },
    };

    const options = {
      logger: {
        info: (msg: string) => console.log('INFO ', msg),
        error: (msg: string) => console.error('ERROR', msg),
      },
    };

    this.tracer = jaeger.initTracer(config, options);
    opentracing.initGlobalTracer(this.tracer);
  }

  getTracer(): opentracing.Tracer {
    return this.tracer;
  }

  startSpan(operationName: string, parentSpan?: opentracing.Span): opentracing.Span {
    const span = this.tracer.startSpan(operationName, { childOf: parentSpan });
    return span;
  }

  inject(span: opentracing.Span, format: string, carrier: any): void {
    this.tracer.inject(span, format as any, carrier);
  }

  extract(format: string, carrier: any): opentracing.SpanContext | null {
    return this.tracer.extract(format as any, carrier);
  }
}
