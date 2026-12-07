package com.rays.service;

import com.rays.common.BaseServiceInt;
import com.rays.common.UserContext;
import com.rays.dto.FacultyDTO;
import com.rays.dto.RoleDTO;
import com.rays.dto.UserDTO;

public interface FacultyServiceInt extends BaseServiceInt<FacultyDTO>{
	
	 public long add(FacultyDTO dto, UserContext userContext);

	    public void update(FacultyDTO dto, UserContext userContext);


}