type LogLevel = 'INFO' | 'WARN' | 'ERROR' | 'DEBUG' | 'STEP';

class Logger {
  private formatMessage(level: LogLevel, message: string, context?: string): string {
    const timestamp = new Date().toISOString();
    const contextTag = context ? ` [${context}]` : '';
    return `[${timestamp}] [${level}]${contextTag} ${message}`;
  }

  info(message: string, context?: string): void {
    console.log(this.formatMessage('INFO', message, context));
  }

  warn(message: string, context?: string): void {
    console.warn(this.formatMessage('WARN', message, context));
  }

  error(message: string, error?: unknown, context?: string): void {
    const details = error instanceof Error ? `: ${error.message}` : error ? `: ${String(error)}` : '';
    console.error(this.formatMessage('ERROR', `${message}${details}`, context));
  }

  debug(message: string, context?: string): void {
    if (process.env.DEBUG) {
      console.debug(this.formatMessage('DEBUG', message, context));
    }
  }

  step(stepNumber: number, description: string): void {
    console.log(this.formatMessage('STEP', `Step ${stepNumber}: ${description}`));
  }
}

export const logger = new Logger();
