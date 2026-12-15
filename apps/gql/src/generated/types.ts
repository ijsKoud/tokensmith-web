import type { GraphQLResolveInfo, GraphQLScalarType, GraphQLScalarTypeConfig } from 'graphql';
import type { AppRecord, Context } from '../context.ts';
export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
export type RequireFields<T, K extends keyof T> = Omit<T, K> & { [P in K]-?: NonNullable<T[P]> };
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
  JSON: { input: Record<string, unknown>; output: Record<string, unknown>; }
};

export type Application = {
  __typename?: 'Application';
  /** Newest first */
  history: Array<HistoryEntry>;
  name: Scalars['String']['output'];
  /** Offered by the application; empty when Authentik does not answer */
  scopes: Array<Scalars['String']['output']>;
  slug: Scalars['ID']['output'];
};

export type CheckStatus =
  | 'FAIL'
  | 'PASS'
  | 'SKIPPED';

export type HistoryEntry = {
  __typename?: 'HistoryEntry';
  createdAt: Scalars['String']['output'];
  scopes: Scalars['String']['output'];
  type: TokenType;
  username: Scalars['String']['output'];
};

export type Inspection = {
  __typename?: 'Inspection';
  checks: TokenChecks;
  claims: Scalars['JSON']['output'];
  header: Scalars['JSON']['output'];
};

export type Mutation = {
  __typename?: 'Mutation';
  /** Collects a user token after the login; works once */
  claimTokens: Tokens;
  createMachineToken: Tokens;
  /** A mutation so the token travels in the body and is never cached */
  inspectToken: Inspection;
  /** Returns the Authentik login to send the browser to */
  startUserLogin: Scalars['String']['output'];
};


export type MutationClaimTokensArgs = {
  code: Scalars['String']['input'];
};


export type MutationCreateMachineTokenArgs = {
  scopes?: InputMaybe<Array<Scalars['String']['input']>>;
  slug: Scalars['ID']['input'];
};


export type MutationInspectTokenArgs = {
  token: Scalars['String']['input'];
};


export type MutationStartUserLoginArgs = {
  scopes?: InputMaybe<Array<Scalars['String']['input']>>;
  slug: Scalars['ID']['input'];
};

export type Query = {
  __typename?: 'Query';
  application: Application;
  /** The applications you may get tokens for */
  applications: Array<Application>;
};


export type QueryApplicationArgs = {
  slug: Scalars['ID']['input'];
};

export type TokenCheck = {
  __typename?: 'TokenCheck';
  detail: Scalars['String']['output'];
  result: CheckStatus;
};

export type TokenChecks = {
  __typename?: 'TokenChecks';
  expiry: TokenCheck;
  issuer: TokenCheck;
  signature: TokenCheck;
};

export type TokenType =
  | 'M2M'
  | 'USER';

/** Freshly issued. Shown once, never stored. */
export type Tokens = {
  __typename?: 'Tokens';
  accessToken: Scalars['String']['output'];
  expiresIn?: Maybe<Scalars['Int']['output']>;
  idToken?: Maybe<Scalars['String']['output']>;
  scope?: Maybe<Scalars['String']['output']>;
};



export type ResolverTypeWrapper<T> = Promise<T> | T;


export type ResolverWithResolve<TResult, TParent, TContext, TArgs> = {
  resolve: ResolverFn<TResult, TParent, TContext, TArgs>;
};
export type Resolver<TResult, TParent = Record<PropertyKey, never>, TContext = Record<PropertyKey, never>, TArgs = Record<PropertyKey, never>> = ResolverFn<TResult, TParent, TContext, TArgs> | ResolverWithResolve<TResult, TParent, TContext, TArgs>;

export type ResolverFn<TResult, TParent, TContext, TArgs> = (
  parent: TParent,
  args: TArgs,
  context: TContext,
  info: GraphQLResolveInfo
) => Promise<TResult> | TResult;

export type SubscriptionSubscribeFn<TResult, TParent, TContext, TArgs> = (
  parent: TParent,
  args: TArgs,
  context: TContext,
  info: GraphQLResolveInfo
) => AsyncIterable<TResult> | Promise<AsyncIterable<TResult>>;

export type SubscriptionResolveFn<TResult, TParent, TContext, TArgs> = (
  parent: TParent,
  args: TArgs,
  context: TContext,
  info: GraphQLResolveInfo
) => TResult | Promise<TResult>;

export interface SubscriptionSubscriberObject<TResult, TKey extends string, TParent, TContext, TArgs> {
  subscribe: SubscriptionSubscribeFn<{ [key in TKey]: TResult }, TParent, TContext, TArgs>;
  resolve?: SubscriptionResolveFn<TResult, { [key in TKey]: TResult }, TContext, TArgs>;
}

export interface SubscriptionResolverObject<TResult, TParent, TContext, TArgs> {
  subscribe: SubscriptionSubscribeFn<any, TParent, TContext, TArgs>;
  resolve: SubscriptionResolveFn<TResult, any, TContext, TArgs>;
}

export type SubscriptionObject<TResult, TKey extends string, TParent, TContext, TArgs> =
  | SubscriptionSubscriberObject<TResult, TKey, TParent, TContext, TArgs>
  | SubscriptionResolverObject<TResult, TParent, TContext, TArgs>;

export type SubscriptionResolver<TResult, TKey extends string, TParent = Record<PropertyKey, never>, TContext = Record<PropertyKey, never>, TArgs = Record<PropertyKey, never>> =
  | ((...args: any[]) => SubscriptionObject<TResult, TKey, TParent, TContext, TArgs>)
  | SubscriptionObject<TResult, TKey, TParent, TContext, TArgs>;

export type TypeResolveFn<TTypes, TParent = Record<PropertyKey, never>, TContext = Record<PropertyKey, never>> = (
  parent: TParent,
  context: TContext,
  info: GraphQLResolveInfo
) => Maybe<TTypes> | Promise<Maybe<TTypes>>;

export type IsTypeOfResolverFn<T = Record<PropertyKey, never>, TContext = Record<PropertyKey, never>> = (obj: T, context: TContext, info: GraphQLResolveInfo) => boolean | Promise<boolean>;

export type NextResolverFn<T> = () => Promise<T>;

export type DirectiveResolverFn<TResult = Record<PropertyKey, never>, TParent = Record<PropertyKey, never>, TContext = Record<PropertyKey, never>, TArgs = Record<PropertyKey, never>> = (
  next: NextResolverFn<TResult>,
  parent: TParent,
  args: TArgs,
  context: TContext,
  info: GraphQLResolveInfo
) => TResult | Promise<TResult>;





/** Mapping between all available schema types and the resolvers types */
export type ResolversTypes = {
  Application: ResolverTypeWrapper<AppRecord>;
  Boolean: ResolverTypeWrapper<Scalars['Boolean']['output']>;
  CheckStatus: CheckStatus;
  HistoryEntry: ResolverTypeWrapper<HistoryEntry>;
  ID: ResolverTypeWrapper<Scalars['ID']['output']>;
  Inspection: ResolverTypeWrapper<Inspection>;
  Int: ResolverTypeWrapper<Scalars['Int']['output']>;
  JSON: ResolverTypeWrapper<Scalars['JSON']['output']>;
  Mutation: ResolverTypeWrapper<Record<PropertyKey, never>>;
  Query: ResolverTypeWrapper<Record<PropertyKey, never>>;
  String: ResolverTypeWrapper<Scalars['String']['output']>;
  TokenCheck: ResolverTypeWrapper<TokenCheck>;
  TokenChecks: ResolverTypeWrapper<TokenChecks>;
  TokenType: TokenType;
  Tokens: ResolverTypeWrapper<Tokens>;
};

/** Mapping between all available schema types and the resolvers parents */
export type ResolversParentTypes = {
  Application: AppRecord;
  Boolean: Scalars['Boolean']['output'];
  HistoryEntry: HistoryEntry;
  ID: Scalars['ID']['output'];
  Inspection: Inspection;
  Int: Scalars['Int']['output'];
  JSON: Scalars['JSON']['output'];
  Mutation: Record<PropertyKey, never>;
  Query: Record<PropertyKey, never>;
  String: Scalars['String']['output'];
  TokenCheck: TokenCheck;
  TokenChecks: TokenChecks;
  Tokens: Tokens;
};

export type ApplicationResolvers<ContextType = Context, ParentType extends ResolversParentTypes['Application'] = ResolversParentTypes['Application']> = {
  history?: Resolver<Array<ResolversTypes['HistoryEntry']>, ParentType, ContextType>;
  name?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  scopes?: Resolver<Array<ResolversTypes['String']>, ParentType, ContextType>;
  slug?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
};

export type HistoryEntryResolvers<ContextType = Context, ParentType extends ResolversParentTypes['HistoryEntry'] = ResolversParentTypes['HistoryEntry']> = {
  createdAt?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  scopes?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  type?: Resolver<ResolversTypes['TokenType'], ParentType, ContextType>;
  username?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
};

export type InspectionResolvers<ContextType = Context, ParentType extends ResolversParentTypes['Inspection'] = ResolversParentTypes['Inspection']> = {
  checks?: Resolver<ResolversTypes['TokenChecks'], ParentType, ContextType>;
  claims?: Resolver<ResolversTypes['JSON'], ParentType, ContextType>;
  header?: Resolver<ResolversTypes['JSON'], ParentType, ContextType>;
};

export interface JsonScalarConfig extends GraphQLScalarTypeConfig<ResolversTypes['JSON'], any> {
  name: 'JSON';
}

export type MutationResolvers<ContextType = Context, ParentType extends ResolversParentTypes['Mutation'] = ResolversParentTypes['Mutation']> = {
  claimTokens?: Resolver<ResolversTypes['Tokens'], ParentType, ContextType, RequireFields<MutationClaimTokensArgs, 'code'>>;
  createMachineToken?: Resolver<ResolversTypes['Tokens'], ParentType, ContextType, RequireFields<MutationCreateMachineTokenArgs, 'slug'>>;
  inspectToken?: Resolver<ResolversTypes['Inspection'], ParentType, ContextType, RequireFields<MutationInspectTokenArgs, 'token'>>;
  startUserLogin?: Resolver<ResolversTypes['String'], ParentType, ContextType, RequireFields<MutationStartUserLoginArgs, 'slug'>>;
};

export type QueryResolvers<ContextType = Context, ParentType extends ResolversParentTypes['Query'] = ResolversParentTypes['Query']> = {
  application?: Resolver<ResolversTypes['Application'], ParentType, ContextType, RequireFields<QueryApplicationArgs, 'slug'>>;
  applications?: Resolver<Array<ResolversTypes['Application']>, ParentType, ContextType>;
};

export type TokenCheckResolvers<ContextType = Context, ParentType extends ResolversParentTypes['TokenCheck'] = ResolversParentTypes['TokenCheck']> = {
  detail?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  result?: Resolver<ResolversTypes['CheckStatus'], ParentType, ContextType>;
};

export type TokenChecksResolvers<ContextType = Context, ParentType extends ResolversParentTypes['TokenChecks'] = ResolversParentTypes['TokenChecks']> = {
  expiry?: Resolver<ResolversTypes['TokenCheck'], ParentType, ContextType>;
  issuer?: Resolver<ResolversTypes['TokenCheck'], ParentType, ContextType>;
  signature?: Resolver<ResolversTypes['TokenCheck'], ParentType, ContextType>;
};

export type TokensResolvers<ContextType = Context, ParentType extends ResolversParentTypes['Tokens'] = ResolversParentTypes['Tokens']> = {
  accessToken?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  expiresIn?: Resolver<Maybe<ResolversTypes['Int']>, ParentType, ContextType>;
  idToken?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  scope?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
};

export type Resolvers<ContextType = Context> = {
  Application?: ApplicationResolvers<ContextType>;
  HistoryEntry?: HistoryEntryResolvers<ContextType>;
  Inspection?: InspectionResolvers<ContextType>;
  JSON?: GraphQLScalarType;
  Mutation?: MutationResolvers<ContextType>;
  Query?: QueryResolvers<ContextType>;
  TokenCheck?: TokenCheckResolvers<ContextType>;
  TokenChecks?: TokenChecksResolvers<ContextType>;
  Tokens?: TokensResolvers<ContextType>;
};

