package com.rays.service;

import org.springframework.stereotype.Service;

import com.rays.common.BaseServiceImpl;
import com.rays.common.UserContext;
import com.rays.dao.UserDAOInt;
import com.rays.dto.RoleDTO;
import com.rays.dto.UserDTO;

@Service
public class UserServiceImpl extends BaseServiceImpl<UserDTO, UserDAOInt> implements UserServiceInt {

	@Override
	public long add(UserDTO dto, UserContext userContext) {
		// TODO Auto-generated method stub
		return 0;
	}

	@Override
	public void update(UserDTO dto, UserContext userContext) {
		// TODO Auto-generated method stub

	}
}
