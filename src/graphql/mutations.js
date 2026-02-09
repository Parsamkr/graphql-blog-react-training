import { gql } from "@apollo/client";

export const CREATE_COMMENT = gql`
  mutation sendComment(
    $email: String!
    $name: String!
    $text: String!
    $slug: String!
  ) {
    createComment(
      data: {
        email: $email
        text: $text
        name: $name
        post: { connect: { slug: $slug } }
      }
    ) {
      id
    }
  }
`;
