import Resolver from '@forge/resolver';

const resolver = new Resolver();

resolver.define('resolver', async (req) => {
  return {
    body: {
      message: 'Hello World from Forge!'
    }
  };
});

export const handler = resolver.getDefinitions();
