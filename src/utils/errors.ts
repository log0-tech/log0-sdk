/**
 * Base error class for Log0 SDK errors
 */
export class Log0Error extends Error {
  public code: string;
  public details?: any;

  constructor(message: string, code: string, details?: any) {
    super(message);
    this.name = 'Log0Error';
    this.code = code;
    this.details = details;
    Object.setPrototypeOf(this, Log0Error.prototype);
  }
}

/**
 * Error thrown when validation fails
 */
export class ValidationError extends Log0Error {
  constructor(message: string, details?: any) {
    super(message, 'VALIDATION_ERROR', details);
    this.name = 'ValidationError';
    Object.setPrototypeOf(this, ValidationError.prototype);
  }
}

/**
 * Error thrown when network request fails
 */
export class NetworkError extends Log0Error {
  constructor(message: string, details?: any) {
    super(message, 'NETWORK_ERROR', details);
    this.name = 'NetworkError';
    Object.setPrototypeOf(this, NetworkError.prototype);
  }
}

/**
 * Error thrown when transaction fails
 */
export class TransactionError extends Log0Error {
  constructor(message: string, details?: any) {
    super(message, 'TRANSACTION_ERROR', details);
    this.name = 'TransactionError';
    Object.setPrototypeOf(this, TransactionError.prototype);
  }
}

/**
 * Error thrown when proof generation/verification fails
 */
export class ProofError extends Log0Error {
  constructor(message: string, details?: any) {
    super(message, 'PROOF_ERROR', details);
    this.name = 'ProofError';
    Object.setPrototypeOf(this, ProofError.prototype);
  }
}

/**
 * Error thrown when swap routing fails
 */
export class SwapError extends Log0Error {
  constructor(message: string, details?: any) {
    super(message, 'SWAP_ERROR', details);
    this.name = 'SwapError';
    Object.setPrototypeOf(this, SwapError.prototype);
  }
}
