package com.rays.service;

import com.rays.common.UserContext;
import com.rays.dto.MarksheetDTO;



public interface MarksheetServiceInt {

    public long add(MarksheetDTO dto, UserContext userContext);

    public void update(MarksheetDTO dto, UserContext userContext);

}