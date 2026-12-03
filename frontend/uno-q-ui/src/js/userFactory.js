// Factory methods keep user data in a consistent, safe shape.
class UserDTOFactory {
  /** Full DTO for the user themselves / admins. */
  static create(user) {
    if (!user) throw new Error('User is required');

    return Object.freeze({
      id: user.id ?? user._id?.toString(),
      email: user.email,
      username: user.username,
      fullName: user.fullName ?? user.name ?? '',
      createdAt: user.createdAt ? new Date(user.createdAt).toISOString() : null,
    });
  }

  /* DTO safe to show to other users. */
  static createPublic(user) {
    const { id, fullName, username } = UserDTOFactory.create(user);
    return Object.freeze({ id, fullName: fullName || username || '' });
  }

  /*Convert an array of users to DTOs. */
  static createList(users = [], { publicOnly = false } = {}) {
    const build = publicOnly ? UserDTOFactory.createPublic : UserDTOFactory.create; //if parameter is true, create public, else create DTO
    return users.map(build);
  }

  /* Validate and shape incoming data (e.g. from a request body) for creating a user. */
  static fromRequest(body = {}) {
    const { email, username, password, createdAt } = body;

    if (!email || !/^\S+@\S+\.\S+$/.test(email)) throw new Error('Valid email is required');
    if (!password || password.length < 8) throw new Error('Password must be at least 8 characters');

    return {
      email: email.trim().toLowerCase(),
      username: username?.trim() ?? '',
      createdAt: createdAt?.trim() ?? '',
      password, // hash in service layer before saving
    };
  }
}

export default UserDTOFactory;