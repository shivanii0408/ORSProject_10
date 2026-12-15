package com.rays.service;

import com.rays.common.BaseServiceInt;
import com.rays.common.UserContext;
import com.rays.dto.RoleDTO;
import com.rays.dto.UserDTO;

public interface UserServiceInt extends BaseServiceInt<UserDTO>{
	
	 public long add(UserDTO dto, UserContext userContext);

	    public void update(UserDTO dto, UserContext userContext);

	    public UserDTO findByLoginId(String loginId, Long id);

		public UserDTO authenticate(String loginId, String password);
		
		
}