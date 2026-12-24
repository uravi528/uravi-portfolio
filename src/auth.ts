
import NextAuth from 'next-auth';
import GitHub from 'next-auth/providers/github';

export const {
  handlers,
  auth,
  signIn,
  signOut,
} = NextAuth({
  providers: [
    GitHub({
      clientId: process.env.AUTH_GITHUB_ID!,
      clientSecret: process.env.AUTH_GITHUB_SECRET!,

      issuer: 'https://github.com/login/oauth',

      authorization: {
        params: {
          scope: 'read:user',
        },
      },
    }),
  ],

  secret: process.env.AUTH_SECRET,

  session: {
    strategy: 'jwt',
    maxAge: 60 * 60 * 8,
  },

  pages: {
    signIn: '/studio',
    error: '/studio',
  },

  callbacks: {
    async signIn({ account, profile }) {
      const owner = process.env.STUDIO_OWNER_ID;

      if (
        !owner ||
        account?.provider !== 'github' ||
        !profile
      ) {
        return false;
      }

      return (
        String(profile.id) === owner &&
        account.providerAccountId === owner
      );
    },

    async jwt({ token, account, profile }) {
      if (
        account?.provider === 'github' &&
        profile
      ) {
        token.githubId = String(profile.id);
      }

      return token;
    },

    async session({ session, token }) {
      return {
        ...session,
        githubId: token.githubId,
      };
    },
  },
});

export async function requireOwner() {
  const session = await auth();
  const owner = process.env.STUDIO_OWNER_ID;

  if (
    !session ||
    !owner ||
    !('githubId' in session) ||
    session.githubId !== owner
  ) {
    return null;
  }

  return session;
}
